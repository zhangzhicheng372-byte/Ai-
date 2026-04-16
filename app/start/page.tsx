"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type ProductOption = "self-upload" | "black-coat" | "green-dress" | "denim-jacket";
type GarmentCategory = "upper_body" | "lower_body" | "dresses";
type PreparedImage = {
  dataUrl: string;
  width: number;
  height: number;
  sizeKb: number;
  warnings: string[];
};

const productOptions = [
  { value: "self-upload", label: "我上传自己的商品图" },
  { value: "black-coat", label: "预置商品：黑色外套" },
  { value: "green-dress", label: "预置商品：绿色连衣裙" },
  { value: "denim-jacket", label: "预置商品：牛仔夹克" }
];

const garmentCategories: Array<{ value: GarmentCategory; label: string; hint: string }> = [
  { value: "upper_body", label: "上装 upper_body", hint: "T 恤、衬衫、毛衣、外套等" },
  { value: "lower_body", label: "下装 lower_body", hint: "裤子、短裤、半身裙等" },
  { value: "dresses", label: "连衣裙 dresses", hint: "连衣裙、长裙等整件裙装" }
];

const presetProductImages: Record<Exclude<ProductOption, "self-upload">, string> = {
  "black-coat":
    "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80",
  "green-dress":
    "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=900&q=80",
  "denim-jacket":
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80"
};

const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

function loadImage(dataUrl: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("图片无法读取，请换一张 JPG、PNG、WEBP 或 AVIF。"));
    image.src = dataUrl;
  });
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("图片读取失败，请重新选择图片。"));
    reader.readAsDataURL(file);
  });
}

function canvasToDataUrl(canvas: HTMLCanvasElement) {
  return new Promise<string>((resolve) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          resolve(canvas.toDataURL("image/webp", 0.86));
          return;
        }

        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.readAsDataURL(blob);
      },
      "image/webp",
      0.86
    );
  });
}

async function prepareImage(file: File, label: string): Promise<PreparedImage> {
  if (!allowedImageTypes.has(file.type)) {
    throw new Error(`${label} 仅支持 JPG、PNG、WEBP、AVIF。`);
  }

  if (file.size > 12 * 1024 * 1024) {
    throw new Error(`${label} 超过 12MB，请先换一张更小的图片。`);
  }

  const originalDataUrl = await readFileAsDataUrl(file);
  const image = await loadImage(originalDataUrl);
  const warnings: string[] = [];
  const ratio = image.width / image.height;

  if (image.width < 512 || image.height < 512) {
    warnings.push(`${label} 分辨率偏低，可能影响试穿细节。`);
  }

  if (ratio < 0.55 || ratio > 0.95) {
    warnings.push(`${label} 不是接近 3:4 的比例，系统会裁切，结果可能不稳定。`);
  }

  const maxWidth = 1600;
  const maxHeight = 2134;
  const scale = Math.min(1, maxWidth / image.width, maxHeight / image.height);
  const width = Math.round(image.width * scale);
  const height = Math.round(image.height * scale);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error(`${label} 压缩失败，请换一张图片。`);
  }

  canvas.width = width;
  canvas.height = height;
  context.drawImage(image, 0, 0, width, height);

  const compressedDataUrl = await canvasToDataUrl(canvas);
  const sizeKb = Math.round((compressedDataUrl.length * 0.75) / 1024);

  if (file.size > 4 * 1024 * 1024) {
    warnings.push(`${label} 原图较大，已在浏览器内压缩后提交。`);
  }

  return {
    dataUrl: compressedDataUrl,
    width,
    height,
    sizeKb,
    warnings
  };
}

export default function StartPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [uploadNotice, setUploadNotice] = useState<string[]>([]);
  const [productOption, setProductOption] = useState<ProductOption>("self-upload");
  const [quota, setQuota] = useState(() => {
    if (typeof window === "undefined") {
      return 3;
    }

    return Number(window.localStorage.getItem("chuandajing_quota") ?? "3");
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (quota <= 0) {
      return;
    }

    setIsSubmitting(true);
    setFormError("");
    setUploadNotice([]);
    const formData = new FormData(event.currentTarget);
    const requestId = crypto.randomUUID();
    const now = new Date().toISOString();
    const userPhoto = formData.get("user_photo");
    const productPhoto = formData.get("product_photo");

    if (!(userPhoto instanceof File) || userPhoto.size === 0) {
      setIsSubmitting(false);
      setFormError("请上传清晰的人像图。");
      return;
    }

    if (!(productPhoto instanceof File) || productPhoto.size === 0) {
      setIsSubmitting(false);
      setFormError("接入 Replicate 测试时，请上传单件衣服商品图。");
      return;
    }

    let userImage: PreparedImage;
    let productImage: PreparedImage;

    try {
      userImage = await prepareImage(userPhoto, "人像图");
      productImage = await prepareImage(productPhoto, "商品图");
    } catch (error) {
      setIsSubmitting(false);
      setFormError(error instanceof Error ? error.message : "图片处理失败，请重新上传。");
      return;
    }

    setUploadNotice([
      `人像图：${userImage.width}x${userImage.height}，约 ${userImage.sizeKb}KB`,
      `商品图：${productImage.width}x${productImage.height}，约 ${productImage.sizeKb}KB`,
      ...userImage.warnings,
      ...productImage.warnings
    ]);

    const payload = {
      id: requestId,
      status: "processing",
      mode: "replicate",
      createdAt: now,
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      contact: String(formData.get("wechat_or_phone") ?? ""),
      category: String(formData.get("category") ?? ""),
      note: String(formData.get("note") ?? ""),
      productOption,
      userPhotoPreview: userImage.dataUrl,
      productPhotoPreview: productImage.dataUrl,
      uploadWarnings: [...userImage.warnings, ...productImage.warnings],
      resultUrl: ""
    };

    window.localStorage.setItem(`chuandajing_request_${requestId}`, JSON.stringify(payload));
    const nextQuota = Math.max(quota - 1, 0);
    window.localStorage.setItem("chuandajing_quota", String(nextQuota));
    setQuota(nextQuota);

    router.push(`/tryon/${requestId}`);
  }

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">开始体验</p>
        <h1>上传照片，模拟一次 AI 试穿流程</h1>
        <p>
          新用户免费试穿 3 次。当前版本会调用 Replicate IDM-VTON 做本地测试，每次提交可能产生 Replicate 费用。
        </p>
      </section>

      <section className="section compact-section">
        <div className="guidance-panel">
          <div>
            <p className="eyebrow">上传前请确认</p>
            <h2>图片越标准，试穿越稳定</h2>
            <p>
              AI 试穿不是普通修图，它需要清楚识别人和衣服。照片不符合要求时，容易出现衣服错位、乱换背景、人物变形。
            </p>
          </div>
          <div className="guidance-grid">
            <article>
              <strong>人像图</strong>
              <p>一个清晰的人，建议正面或轻微侧身，全身或半身完整，身体不要被大面积遮挡。</p>
            </article>
            <article>
              <strong>商品图</strong>
              <p>单件衣服最佳，平铺图、白底图、清晰模特图都可以；不要用复杂拼图或多件衣服混在一起。</p>
            </article>
            <article>
              <strong>类别</strong>
              <p>请选择 upper_body、lower_body 或 dresses。类别选错会明显影响结果。</p>
            </article>
          </div>
        </div>
      </section>

      <section className="form-layout">
        <form className="tryon-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              姓名
              <input name="name" placeholder="例如：小林" required />
            </label>
            <label>
              邮箱
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              微信/电话
              <input name="wechat_or_phone" placeholder="用于后续联系" required />
            </label>
            <label>
              试穿类别
              <select name="category" required defaultValue="">
                <option value="" disabled>
                  请选择
                </option>
                {garmentCategories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="wide">
              上传我的照片
              <span className="upload-box">
                选择一张清晰正面照
                <input name="user_photo" type="file" accept="image/*" required />
              </span>
              <small>建议 3:4 比例；如果不是 3:4，后续接 Replicate 时会启用 crop。</small>
            </label>
            <label>
              选择试穿产品
              <select
                name="product_select"
                value={productOption}
                onChange={(event) => setProductOption(event.target.value as ProductOption)}
              >
                {productOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              上传试穿产品
              <span className="upload-box">
                {productOption === "self-upload" ? "请选择商品图" : "已选择预置商品，可跳过上传"}
                <input
                  name="product_photo"
                  type="file"
                  accept="image/*"
                  required={productOption === "self-upload"}
                />
              </span>
              <small>接入 Replicate 测试时必须上传商品图；建议单件衣服，最好是平铺图、白底图或清晰模特图。</small>
            </label>
            <div className="wide category-help">
              {garmentCategories.map((category) => (
                <span key={category.value}>{category.label}：{category.hint}</span>
              ))}
            </div>
            <label className="wide">
              备注
              <textarea name="note" placeholder="例如：Short Sleeve Round Neck T-shirt / gray loose pants / black turtleneck" />
            </label>
          </div>

          <div className="form-actions">
            <button className="primary" type="submit" disabled={isSubmitting || quota <= 0}>
              {isSubmitting ? "正在压缩并提交..." : quota <= 0 ? "免费次数已用完" : "调用 Replicate 开始试穿"}
            </button>
          </div>
          {formError ? <p className="form-error">{formError}</p> : null}
          {uploadNotice.length > 0 ? (
            <div className="upload-summary">
              {uploadNotice.map((notice) => (
                <span key={notice}>{notice}</span>
              ))}
            </div>
          ) : null}
        </form>

        <aside className="sidebar-panel">
          <p className="eyebrow">本地测试状态</p>
          <h2>剩余 {quota} 次</h2>
          <p className="mock-note">
            本地会把请求写入浏览器 localStorage，结果页会调用后端接口，再由后端安全读取 Replicate token。
          </p>
          <ul className="status-list">
            <li>
              <span className="dot active" />
              未接 Supabase
            </li>
            <li>
              <span className="dot active" />
              未接 n8n
            </li>
            <li>
              <span className="dot active" />
              已接 Replicate 测试接口
            </li>
          </ul>
        </aside>
      </section>
    </>
  );
}
