import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

const workflow = await readFile(new URL("../workflows/pages.yml", import.meta.url), "utf8");
const wait = workflow.match(/^          script: \|\n((?:^            .*\n|^\n)+)/m)[1];
const current = { name: "github-pages-2", id: 222, expired: false };
const previous = { name: "github-pages-1", id: 111, expired: false };

async function verify(responses, id = "222") {
  const delays = [];
  const context = { repo: { owner: "org", repo: "site" }, runId: 123 };
  const github = { rest: { actions: {
    async listWorkflowRunArtifacts(args) {
      assert.equal(args.run_id, 123);
      assert.equal(args.name, current.name);
      return { data: { artifacts: responses.shift() ?? [] } };
    },
  } } };
  await runInNewContext("(async () => {\n" + wait + "\n})()", {
    context, github, core: { info() {} },
    process: { env: { ARTIFACT_ID: id, PAGES_ARTIFACT: current.name } },
    setTimeout(resolve, ms) { delays.push(ms); resolve(); },
  });
  return delays;
}

test("upload and deploy select the same attempt-specific artifact", () => {
  assert.ok(workflow.includes("PAGES_ARTIFACT: github-pages-${{ github.run_attempt }}"));
  assert.ok(workflow.includes("name: ${{ env.PAGES_ARTIFACT }}"));
  assert.ok(workflow.includes("artifact_name: ${{ env.PAGES_ARTIFACT }}"));
  assert.ok(workflow.includes("ARTIFACT_ID: ${{ steps.upload.outputs.artifact_id }}"));
});

test("wait for visibility and ignore earlier attempts in the same run", async () => {
  assert.deepEqual(await verify([[], [previous], [previous, current]]), [2000, 3000, 5000]);
});

test("stop on a missing, stale, expired, or ambiguous upload", async () => {
  await assert.rejects(verify([], ""), /Missing Pages upload metadata/);
  await assert.rejects(verify([]), /still missing/);
  for (const rows of [[{ ...current, id: 111 }], [{ ...current, expired: true }], [current, current]]) {
    await assert.rejects(verify([rows]), /Unexpected Pages artifact/);
  }
});
