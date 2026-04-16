export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">隐私说明</p>
        <h1>试穿体验应该清楚说明图片如何被使用</h1>
        <p>
          当前本地测试版本主要把图片保存在你的浏览器 localStorage 中；调用 Replicate 时，图片会发送给后端接口并转交给 Replicate 生成结果。
        </p>
      </section>

      <section className="section privacy-list">
        <article>
          <h2>当前测试阶段</h2>
          <p>人像图和商品图用于本次试穿请求，不接入正式数据库。你可以清理浏览器数据来删除本地记录。</p>
        </article>
        <article>
          <h2>正式上线计划</h2>
          <p>会增加账户体系、图片删除入口、保存周期说明、用户授权说明，以及后台审计记录。</p>
        </article>
        <article>
          <h2>用户承诺</h2>
          <p>请上传本人照片或已获授权的图片，不上传他人隐私照、身份证件照、敏感场景图片。</p>
        </article>
      </section>
    </>
  );
}
