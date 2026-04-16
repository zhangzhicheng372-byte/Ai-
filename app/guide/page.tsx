import Link from "next/link";
import Image from "next/image";

const goodRules = [
  "单人清晰，身体主体完整",
  "光线均匀，背景不抢主体",
  "商品图尽量是单件衣服",
  "上装选 upper_body，下装选 lower_body，连衣裙选 dresses"
];

const badRules = [
  "多人合照或脸、身体被遮挡",
  "截图、拼图、模糊小图",
  "一张商品图里有多件衣服",
  "类别和衣服不匹配"
];

export default function GuidePage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">上传指南</p>
        <h1>图片越标准，试穿越稳定</h1>
        <p>
          AI 试穿对输入图很敏感。先把图片准备好，比反复生成更省时间，也更省 API 成本。
        </p>
      </section>

      <section className="section guide-comparison">
        <article className="guide-card good">
          <h2>推荐上传</h2>
          {goodRules.map((rule) => (
            <p key={rule}>{rule}</p>
          ))}
        </article>
        <article className="guide-card bad">
          <h2>尽量避免</h2>
          {badRules.map((rule) => (
            <p key={rule}>{rule}</p>
          ))}
        </article>
      </section>

      <section className="section split-showcase">
        <div>
          <Image
            src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80"
            alt="清晰人像示例"
            width={1200}
            height={1500}
          />
        </div>
        <div className="showcase-copy">
          <p className="eyebrow">建议参数</p>
          <h2>3:4 比例更适合当前测试模型</h2>
          <p>
            当前 Replicate IDM-VTON 测试接口会启用 crop。上传前我们会压缩图片并提示风险，减少大图导致的超时。
          </p>
          <Link className="button primary" href="/start">
            按指南上传
          </Link>
        </div>
      </section>
    </>
  );
}
