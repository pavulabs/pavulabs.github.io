import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

const read = name => readFile(new URL("../workflows/" + name + ".yml", import.meta.url), "utf8");
const bot = await read("reviewbot");
const ci = await read("site-ci");
const blocks = [...bot.matchAll(/^          script: \|\n((?:^            .*\n|^\n)+)/gm)];
assert.equal(blocks.length, 2);

const head = { sha: "a".repeat(40), ref: "feature", repo: { id: 17 } };
const pr = { number: 9, state: "open", draft: false, head, base: { sha: "b".repeat(40) } };
const existing = {
  user: { login: "github-actions[bot]" },
  body: "<!-- pavu-reviewbot:" + head.sha + " -->",
};

async function execute(index, { pulls = [pr], reviews = [], linked = [] } = {}) {
  const outputs = {};
  const writes = [];
  const core = { notice() {}, setOutput(k, v) { outputs[k] = v; } };
  const context = {
    repo: { owner: "org", repo: "site" },
    payload: { repository: { id: 17 }, workflow_run: { head_branch: head.ref, pull_requests: linked } },
  };
  const github = {
    rest: { pulls: {
      list: "pulls", listReviews: "reviews",
      get: async args => {
        assert.equal(args.pull_number, 9);
        return { data: pulls[0] };
      },
      createReview: args => writes.push(args),
    } },
    async paginate(type, args) {
      if (type === "pulls") {
        assert.equal(args.head, "org:feature");
        return pulls;
      }
      assert.equal(args.pull_number, pr.number);
      return reviews;
    },
  };
  const env = { REVIEWED_COMMIT: head.sha, PULL_NUMBER: "9", BASE_SHA: pr.base.sha,
    REVIEWBOT_MESSAGE: "Checked", MODEL_ID_B64: Buffer.from("model").toString("base64") };
  await runInNewContext("(async () => {\n" + blocks[index][1] + "\n})()",
    { github, core, context, process: { env }, Buffer });
  return { outputs, writes };
}

test("only Site CI for this repository can start trusted analysis", () => {
  assert.match(ci, /types: \[opened, synchronize, reopened, ready_for_review\]/);
  assert.match(bot, /workflows: \["Site CI"\]/);
  assert.match(bot, /workflow_run\.event == 'pull_request'/);
  assert.match(bot, /workflow_run\.head_repository\.full_name == github.repository/);
  assert.match(bot, /workflow_run\.path == '\.github\/workflows\/site-ci.yml'/);
  assert.doesNotMatch(bot, /pull_request_target:|^ +ref:|actions\/download-artifact/m);
  assert.doesNotMatch(bot.split("\n  publish:")[0], /: write/);
  assert.doesNotMatch(bot.split("\n  publish:")[1], /secrets\.|checkout@/);
});

test("resolve the exact open PR even without a pull_requests payload", async () => {
  const { outputs } = await execute(0);
  assert.deepEqual(outputs, { pull_number: 9, base_sha: pr.base.sha, should_review: "true" });
  for (const change of [{ draft: true }, { state: "closed" }, { head: { ...head, repo: null } },
    { head: { ...head, repo: { id: 18 } } }, { head: { ...head, sha: "stale" } },
    { head: { ...head, ref: "unrelated" } }]) {
    const opts = { pulls: [{ ...pr, ...change }] };
    assert.equal((await execute(0, opts)).outputs.should_review, undefined);
  }
  assert.equal((await execute(0, { linked: [{ number: 8 }] })).outputs.should_review, undefined);
  const pulls = [pr, { ...pr, number: 10 }];
  assert.equal((await execute(0, { pulls })).outputs.should_review, undefined);
  assert.equal((await execute(0, { pulls, linked: [{ number: 9 }] })).outputs.pull_number, 9);
});

test("suppress duplicate calls and reviews, even on a rerun", async () => {
  const opts = { reviews: [existing] };
  assert.equal((await execute(0, opts)).outputs.should_review, "false");
  assert.equal((await execute(1, opts)).writes.length, 0);
});

test("publish a comment only while the reviewed PR is current", async () => {
  for (const change of [{ state: "closed" }, { draft: true }, { head: { ...head, sha: "changed" } },
    { base: { sha: "moved" } }, { head: { ...head, repo: { id: 18 } } }]) {
    assert.equal((await execute(1, { pulls: [{ ...pr, ...change }] })).writes.length, 0);
  }
  const { writes } = await execute(1);
  assert.equal(writes.length, 1);
  assert.equal(writes[0].event, "COMMENT");
  assert.equal(writes[0].commit_id, head.sha);
  assert.equal(writes[0].pull_number, pr.number);
  assert.ok(writes[0].body.startsWith(existing.body));
  assert.match(writes[0].body, /Model ID/);
});
