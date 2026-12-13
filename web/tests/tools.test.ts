import fs from "node:fs";
import vm from "node:vm";
import { expect, it } from "vitest";

const code = fs.readFileSync("portable/tools.js", "utf8");

function tool(name: string) {
  const field = () => ({
    checked:false, disabled:false, hidden:false, value: "", textContent: "", innerHTML: "", files: [] as File[],
    addEventListener() {}, insertAdjacentHTML() {},
    async onsubmit(event: {preventDefault(): void}) {event.preventDefault()}, oninput() {}, async onchange() {}, onclick() {},
  });
  const nodes: Record<string, ReturnType<typeof field>> = {};
  const $ = (id: string) => nodes[id] ??= field();
  const e = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  vm.runInNewContext(code + "\n" + name + "()", {window:{}, $, e, TextDecoder});
  return $;
}

it("counts Turkish words with apostrophes and flags sentences over 20 words", () => {
  const $ = tool("analysisTool");
  $("passage").value = "İzmir’de bahar. " + "Bir ".repeat(21) + "!";
  $("passage").oninput();
  expect($("result").innerHTML).toContain("<b>23</b>");
  expect($("result").innerHTML).toContain("<b>2</b>");
  expect($("result").innerHTML).toContain("1 uzun cümle");
});

it("searches UTF-8 files and pasted text with Turkish casing and escapes markup", async () => {
  const $ = tool("fileTool");
  $("files").files = [new File(["İZMİR <img>"], "il.txt"), new File(["izmir"], "il.md")];
  $("term").value = "izmir";
  $("paste").value = "Izmir İzmir";
  await $("files").onchange();
  expect($("result").innerHTML).toContain("3 eşleşme");
  expect($("result").innerHTML).toContain("&lt;img&gt;");
  expect($("result").innerHTML).not.toContain("<img>");
});

it("isolates word changes and handles a long shared passage", () => {
  const $ = tool("compareTool");
  const intro = "İşte ".repeat(1500);
  $("beforeText").value = intro + "mavi gök.";
  $("afterText").value = intro + "açık gök.";
  $("beforeText").oninput();
  expect($("result").innerHTML).toContain("<del>mavi</del> <ins>açık</ins> gök.");
  $("afterText").value = $("beforeText").value;
  $("afterText").oninput();
  expect($("result").innerHTML).toContain("0 silinen");
  expect($("result").innerHTML).toContain("0 eklenen");
});

it("replaces the demo with the selected file and searches its contents", async () => {
  const $ = tool("fileTool");
  $("sample").onclick();
  $("files").files = [new File(["Ankara trenleri"], "sefer.txt")];
  await $("files").onchange();
  expect($("paste").value).toBe("");
  expect($("term").value).toBe("");
  expect($("loaded").textContent).toContain("sefer.txt");
  expect($("result").innerHTML).toContain("Ankara trenleri");
  $("term").value = "istanbul";
  $("term").oninput();
  expect($("result").innerHTML).toContain("0 eşleşme");
  $("term").value = "ankara";
  $("term").oninput();
  expect($("result").innerHTML).toContain("1 eşleşme");
});

it("quotes the correct file and handles missing evidence", async () => {
  const $ = tool("fileTool");
  $("files").files = [
    new File(["Son başvuru tarihi 14 Mayıs 2027."], "duyuru.txt"),
    new File(["Başvuru ücreti 250 TL."], "ödeme.txt"),
  ];
  await $("files").onchange();
  const ask = async (value: string) => {
    $("question").value = value;
    await $("askForm").onsubmit({preventDefault() {}});
    return $("answer").innerHTML;
  };
  const date = await ask("Son başvuru tarihi ne zaman?");
  expect(date).toContain("duyuru.txt");
  expect(date).toContain("14 Mayıs 2027");
  expect(date).not.toContain("250 TL");
  expect(await ask("Başvuru ücreti ne kadar?")).toContain("250 TL");
  expect(await ask("Kargo ücreti ne kadar?")).toContain("bulamadım");
  $("empty").onclick();
  expect($("answer").textContent).toBe("");
  expect($("question").value).toBe("");
});

it("keeps document tools offline and limits model references to BİLGEM", () => {
  const page = fs.readFileSync("portable/site.html", "utf8");
  expect(page).toContain("connect-src 'none'");
  expect(code).not.toMatch(/\b(fetch|XMLHttpRequest|WebSocket|sendBeacon)\b/);
  const models = JSON.parse(fs.readFileSync("../data/models/models.json", "utf8"));
  for (const model of models) {
    if (model.hfId) {
      expect(model.hfId).toMatch(/^BILGEM-AI\//);
      expect(model.links.huggingface).toBe("https://huggingface.co/" + model.hfId);
    }
  }
});
