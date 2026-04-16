import Link from "next/link";

export default function StoryPage() {
  return (
    <>
      <section className="page-hero story-hero">
        <p className="eyebrow">品牌故事</p>
        <h1>穿搭镜，给购买前的犹豫一个画面</h1>
        <p>
          我们相信，很多退换货不是因为衣服不好，而是用户在下单前没有机会看到“穿在自己身上”的样子。
        </p>
      </section>

      <section className="section story-layout">
        <article>
          <p className="eyebrow">为什么做</p>
          <h2>从“看模特”回到“看自己”</h2>
          <p>
            传统商品图解决的是展示问题，却很难解决适配问题。不同身高、肤色、肩宽、气质和场景，都会改变一件衣服的判断。
          </p>
          <p>
            穿搭镜想把试衣间搬到购买前，让用户更早做判断，也让商家更少面对无效退换、反复沟通和低质量转化。
          </p>
        </article>
        <article>
          <p className="eyebrow">现在做什么</p>
          <h2>先做一个真实可用的闭环</h2>
          <p>
            第一阶段不追求复杂商城，也不追求一次做到全部品类。我们先把上传、校验、生成、结果展示、失败原因和配额这条链路跑通。
          </p>
          <p>
            后续会逐步接入国内可访问的商用试穿接口、手机号登录、图片存储、订单和会员权益。
          </p>
        </article>
      </section>

      <section className="section final-cta">
        <p className="eyebrow">买前试穿，少一次退换货</p>
        <h2>让购物决策更接近真实的自己</h2>
        <Link className="button primary" href="/start">
          开始体验
        </Link>
      </section>
    </>
  );
}
