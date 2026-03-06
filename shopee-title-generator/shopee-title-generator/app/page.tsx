"use client";

import { useState } from "react";

type ResultData = {
  recommendedTitle: string;
  titles: string[];
  seoKeywords: string[];
  longTailKeywords: string[];
  tags: string[];
  shortDescription: string;
};

const initialForm = {
  productName: "",
  productType: "",
  features: "",
  scenes: "",
  material: "",
  platform: "蝦皮",
  titleCount: "10"
};

export default function HomePage() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ResultData | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "生成失敗，請稍後再試。");
      }
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "發生未知錯誤");
    } finally {
      setLoading(false);
    }
  }

  function copyText(text: string) {
    navigator.clipboard.writeText(text);
  }

  return (
    <main className="page">
      <div className="container">
        <div className="hero">
          <h1>蝦皮爆款標題生成器</h1>
          <p>輸入商品資訊，一鍵生成標題、SEO 關鍵字、長尾詞、標籤與短描述。</p>
        </div>

        <div className="grid">
          <section className="card">
            <h2 className="section-title">商品資料輸入</h2>
            <form className="form-grid" onSubmit={handleSubmit}>
              <div>
                <label className="label">商品名稱</label>
                <input className="input" value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} placeholder="例如：運動相機收納盒" required />
              </div>
              <div>
                <label className="label">商品類型</label>
                <input className="input" value={form.productType} onChange={(e) => setForm({ ...form, productType: e.target.value })} placeholder="例如：攝影配件 / 清潔用品 / 收納用品" />
              </div>
              <div>
                <label className="label">核心特色</label>
                <textarea className="textarea" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} placeholder="例如：防水、防震、輕巧便攜、防摔耐用" required />
              </div>
              <div>
                <label className="label">使用場景</label>
                <textarea className="textarea" value={form.scenes} onChange={(e) => setForm({ ...form, scenes: e.target.value })} placeholder="例如：旅行攝影、外出收納、家用、車內" required />
              </div>
              <div>
                <label className="label">材質 / 規格</label>
                <input className="input" value={form.material} onChange={(e) => setForm({ ...form, material: e.target.value })} placeholder="例如：EVA 硬殼 / 金屬 / 可水洗纖維" />
              </div>
              <div>
                <label className="label">目標平台</label>
                <select className="select" value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })}>
                  <option value="蝦皮">蝦皮</option>
                  <option value="淘寶">淘寶</option>
                  <option value="拼多多">拼多多</option>
                </select>
              </div>
              <div>
                <label className="label">標題數量</label>
                <select className="select" value={form.titleCount} onChange={(e) => setForm({ ...form, titleCount: e.target.value })}>
                  <option value="5">5 條</option>
                  <option value="10">10 條</option>
                  <option value="20">20 條</option>
                </select>
              </div>
              <div className="actions">
                <button className="primary" type="submit" disabled={loading}>{loading ? "生成中..." : "一鍵生成"}</button>
                <button className="secondary" type="button" disabled={loading} onClick={() => { setForm(initialForm); setResult(null); setError(null); }}>清空</button>
              </div>
              <p className="notice">部署前請先在平台環境變數設定 <strong>OPENAI_API_KEY</strong>。</p>
              {error ? <p style={{ color: "#dc2626", margin: 0 }}>{error}</p> : null}
            </form>
          </section>

          <section className="card">
            <h2 className="section-title">AI 生成結果</h2>
            {!result ? <p className="muted">送出商品資訊後，結果會顯示在這裡。</p> : (
              <>
                <div className="result-block">
                  <h3>推薦主標題</h3>
                  <div className="result-box">
                    <p style={{ marginTop: 0 }}>{result.recommendedTitle}</p>
                    <button className="secondary" type="button" onClick={() => copyText(result.recommendedTitle)}>複製主標題</button>
                  </div>
                </div>

                <div className="result-block">
                  <h3>爆款標題</h3>
                  <div className="result-box">
                    <ol className="list">
                      {result.titles.map((item, index) => <li key={index}>{item}</li>)}
                    </ol>
                    <div className="actions">
                      <button className="secondary" type="button" onClick={() => copyText(result.titles.join("\n"))}>複製全部標題</button>
                    </div>
                  </div>
                </div>

                <div className="result-block">
                  <h3>SEO 關鍵字</h3>
                  <div className="result-box">
                    <div className="tag-wrap">
                      {result.seoKeywords.map((item, index) => <span className="tag" key={index}>{item}</span>)}
                    </div>
                    <div className="actions">
                      <button className="secondary" type="button" onClick={() => copyText(result.seoKeywords.join("、"))}>複製 SEO 關鍵字</button>
                    </div>
                  </div>
                </div>

                <div className="result-block">
                  <h3>長尾關鍵字</h3>
                  <div className="result-box">
                    <div className="tag-wrap">
                      {result.longTailKeywords.map((item, index) => <span className="tag" key={index}>{item}</span>)}
                    </div>
                  </div>
                </div>

                <div className="result-block">
                  <h3>蝦皮標籤</h3>
                  <div className="result-box">
                    <div className="tag-wrap">
                      {result.tags.map((item, index) => <span className="tag" key={index}>{item}</span>)}
                    </div>
                  </div>
                </div>

                <div className="result-block">
                  <h3>商品短描述</h3>
                  <div className="result-box">
                    <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{result.shortDescription}</p>
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
