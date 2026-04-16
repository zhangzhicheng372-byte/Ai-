const faqs = [
  {
    question: "免费试穿 3 次怎么用？",
    answer: "本地测试会在提交请求时扣减 1 次。刷新后次数保存在当前浏览器，后续接数据库后再做真实账户配额。"
  },
  {
    question: "现在会真的调用 AI 吗？",
    answer: "本地测试已接 Replicate IDM-VTON。没有绑定 Billing 时可能会被限流，正式上线前会改成更稳定的商用接口。"
  },
  {
    question: "支持哪些服装类型？",
    answer: "当前测试先支持 upper_body、lower_body、dresses。商品图建议是单件衣服，类别选错会影响结果。"
  },
  {
    question: "为什么国内用户打不开本地网站？",
    answer: "localhost 只能在你的电脑打开。国内用户要访问，需要把网站部署到公网服务器，并绑定域名。"
  },
  {
    question: "面向国内市场应该怎么部署？",
    answer: "如果服务器放中国大陆，一般需要先做 ICP 备案；如果放香港、新加坡或海外，可以更快上线，但国内速度和稳定性要用 CDN 与网络测试验证。"
  },
  {
    question: "正式上线还需要替换什么？",
    answer: "Replicate IDM-VTON 适合本地测试但不适合商用。正式版建议替换成商用授权清晰、国内访问稳定的试穿 API。"
  }
];

export default function FaqPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">FAQ</p>
        <h1>先把疑问说清楚</h1>
        <p>这个页面承接用户对免费次数、隐私、支持品类和上线计划的疑问。</p>
      </section>

      <section className="section faq-grid">
        {faqs.map((faq) => (
          <article className="faq-item" key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </article>
        ))}
      </section>
    </>
  );
}
