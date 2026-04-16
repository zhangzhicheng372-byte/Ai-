import Link from "next/link";

export default function SuccessPage() {
  return (
    <section className="page-hero">
      <p className="eyebrow">提交成功</p>
      <h1>我们已收到你的试穿申请</h1>
      <p>你现在可以继续体验模拟试穿流程。真实模型、图片存储和数据库会在下一阶段接入。</p>
      <div className="hero-actions">
        <Link className="button primary" href="/start">
          继续体验
        </Link>
        <Link className="button light" href="/">
          返回首页
        </Link>
      </div>
    </section>
  );
}
