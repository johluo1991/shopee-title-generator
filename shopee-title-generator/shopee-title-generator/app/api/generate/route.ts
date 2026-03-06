import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function cleanJson(text: string) {
  return text.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "").trim();
}

export async function POST(request: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return Response.json({ error: "缺少 OPENAI_API_KEY 環境變數。" }, { status: 500 });
    }

    const body = await request.json();
    const { productName, productType, features, scenes, material, platform, titleCount } = body;

    if (!productName || !features || !scenes) {
      return Response.json({ error: "請至少填寫商品名稱、核心特色、使用場景。" }, { status: 400 });
    }

    const prompt = `
你是資深電商 SEO 與 ${platform} 商品文案專家。
請根據商品資訊，輸出適合 ${platform} 的繁體中文內容。

請嚴格輸出 JSON，不要加任何額外說明，不要加 markdown code block。
JSON 格式如下：
{
  "recommendedTitle": "",
  "titles": ["", ""],
  "seoKeywords": ["", ""],
  "longTailKeywords": ["", ""],
  "tags": ["#", "#"],
  "shortDescription": ""
}

規則：
1. titles 產出 ${titleCount} 條。
2. recommendedTitle 必須是最推薦、最適合出單的一條。
3. seoKeywords 產出 30 個。
4. longTailKeywords 產出 10 個。
5. tags 產出 10 個，保留 # 開頭。
6. shortDescription 控制在 50 到 100 字。
7. 標題要自然、可搜尋、避免重複堆詞。
8. 核心關鍵字盡量放前面，功能賣點放中間，場景詞放後面。

商品資訊：
商品名稱：${productName}
商品類型：${productType || "未提供"}
核心特色：${features}
使用場景：${scenes}
材質規格：${material || "未提供"}
平台：${platform}
`.trim();

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt
    });

    const text = response.output_text;
    const parsed = JSON.parse(cleanJson(text));

    return Response.json(parsed);
  } catch (error) {
    const message = error instanceof Error ? error.message : "生成失敗";
    return Response.json({ error: message }, { status: 500 });
  }
}
