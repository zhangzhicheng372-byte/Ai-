import Link from "next/link";
import Image from "next/image";

const examples = [
  {
    title: "通勤外套",
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    title: "连衣裙",
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80"
    ]
  },
  {
    title: "休闲夹克",
    images: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80"
    ]
  }
];

export default function ExamplesPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">试穿示例</p>
        <h1>用三张图理解一次试穿</h1>
        <p>每个示例依次展示用户原图、商品图、模拟生成后的结果图。</p>
      </section>

      <section className="section">
        <div className="example-grid">
          {examples.map((example) => (
            <article className="example-card" key={example.title}>
              <h3>{example.title}</h3>
              <div className="example-strip">
                {example.images.map((image, index) => (
                  <Image
                    key={image}
                    src={image}
                    alt={`${example.title}示例 ${index + 1}`}
                    width={600}
                    height={750}
                  />
                ))}
              </div>
              <Link className="button light" href="/start">
                试试这个流程
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
