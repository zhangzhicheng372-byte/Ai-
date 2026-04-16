import Link from "next/link";
import Image from "next/image";

const steps = [
  {
    title: "上传人像",
    copy: "选择清晰单人照片，系统会在提交前检查格式、大小和比例。"
  },
  {
    title: "上传衣服",
    copy: "单件商品图更稳定，平铺、白底或清晰模特图都可以先测。"
  },
  {
    title: "生成预览",
    copy: "先看上身效果，再决定买不买，减少冲动下单和反复退换。"
  }
];

const promises = [
  "买前试穿，减少尺码和风格误判",
  "上传前校验图片，降低生成失败率",
  "保留可替换 Provider，后续切换商用接口",
  "面向国内购物链路，预留手机号、微信和支付接入"
];

const scenes = [
  {
    title: "日常购物",
    copy: "把购物车里的衣服先穿到自己身上，看颜色、版型和气质是否合适。"
  },
  {
    title: "内容种草",
    copy: "达人和店主可以快速验证一套搭配是否适合做封面或短视频素材。"
  },
  {
    title: "品牌陈列",
    copy: "新品上架前，用统一流程收集试穿请求、失败原因和用户反馈。"
  }
];

export default function HomePage() {
  return (
    <>
      <section className="hero hero-with-photo">
        <div className="hero-copy">
          <p className="eyebrow">穿搭镜 FITTING MIRROR</p>
          <h1>买前试穿，少一次退换货</h1>
          <p>
            面向国内购物场景的 AI 试穿体验。上传人像和单件商品图，先预览上身效果，再决定是否下单。
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/start">
              开始试穿
            </Link>
            <Link className="button secondary" href="/guide">
              查看上传指南
            </Link>
          </div>
        </div>
      </section>

      <section className="section editorial-band">
        <p className="eyebrow">不是多买几件再退掉</p>
        <h2>穿搭镜希望把购物决策提前到下单之前</h2>
        <p>
          退换货消耗时间、运费、客服和情绪。穿搭镜先做一件简单的事：让用户在购买前看到更接近自己的穿着预览。
        </p>
      </section>

      <section className="section two-column">
        <div>
          <p className="eyebrow">核心流程</p>
          <h2>三步完成一次试穿请求</h2>
          <p>
            当前版本已接入 Replicate 测试接口，正式商用前会替换成授权清晰、国内访问更稳定的试穿服务。
          </p>
        </div>
        <div className="step-list">
          {steps.map((step, index) => (
            <div className="step-item" key={step.title}>
              <span>{index + 1}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section split-showcase">
        <div>
          <Image
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"
            alt="时装试穿场景"
            width={1200}
            height={1500}
          />
        </div>
        <div className="showcase-copy">
          <p className="eyebrow">为国内电商习惯设计</p>
          <h2>从“好不好看”到“适不适合我”</h2>
          <p>
            用户不是缺衣服，而是缺少确认感。穿搭镜把人像、商品图、类别、备注和结果状态组织成一条可追踪链路。
          </p>
          <div className="mini-metrics">
            <span>3 次免费体验</span>
            <span>上传前校验</span>
            <span>失败原因可见</span>
          </div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">使用场景</p>
        <h2>让试穿成为购买前的固定动作</h2>
        <div className="tile-grid">
          {scenes.map((item) => (
            <article className="tile" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section promise-section">
        <div>
          <p className="eyebrow">产品原则</p>
          <h2>先把每一次试穿做得清楚、可解释、可复盘</h2>
        </div>
        <div className="promise-list">
          {promises.map((item) => (
            <div key={item}>{item}</div>
          ))}
        </div>
      </section>

      <section className="section final-cta">
        <p className="eyebrow">准备好了吗</p>
        <h2>上传一张清晰照片，先试一次</h2>
        <div className="hero-actions">
          <Link className="button primary" href="/start">
            免费开始
          </Link>
          <Link className="button light" href="/story">
            了解品牌故事
          </Link>
        </div>
      </section>
    </>
  );
}
