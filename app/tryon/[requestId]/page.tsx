"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";

type TryonRequest = {
  id: string;
  status: "processing" | "succeeded" | "failed";
  createdAt: string;
  name: string;
  email: string;
  contact: string;
  category: string;
  note: string;
  productOption: string;
  userPhotoPreview: string;
  productPhotoPreview: string;
  resultUrl: string;
  provider?: string;
  latencyMs?: number;
  errorMessage?: string;
  uploadWarnings?: string[];
};

export default function TryonResultPage() {
  const params = useParams<{ requestId: string }>();
  const requestId = useMemo(() => params.requestId, [params.requestId]);
  const [request, setRequest] = useState<TryonRequest | null>(() => {
    if (typeof window === "undefined") {
      return null;
    }

    const raw = window.localStorage.getItem(`chuandajing_request_${requestId}`);
    return raw ? (JSON.parse(raw) as TryonRequest) : null;
  });
  const [status, setStatus] = useState<TryonRequest["status"]>(() => request?.status ?? "processing");
  const [progress, setProgress] = useState(22);
  const hasStartedRequest = useRef(false);

  function retryTryOn() {
    if (!request) {
      return;
    }

    const nextRequest = {
      ...request,
      status: "processing" as const,
      resultUrl: "",
      errorMessage: undefined
    };

    hasStartedRequest.current = false;
    setProgress(22);
    setStatus("processing");
    setRequest(nextRequest);
    window.localStorage.setItem(`chuandajing_request_${requestId}`, JSON.stringify(nextRequest));
  }

  useEffect(() => {
    if (!request || status !== "processing") {
      return;
    }

    if (hasStartedRequest.current) {
      return;
    }

    hasStartedRequest.current = true;
    const activeRequest = request;

    const progressTimer = window.setInterval(() => {
      setProgress((current) => Math.min(current + 18, 94));
    }, 550);

    async function runTryOn() {
      try {
        const response = await fetch(activeRequest.userPhotoPreview);
        const productResponse = await fetch(activeRequest.productPhotoPreview);
        const userBlob = await response.blob();
        const productBlob = await productResponse.blob();
        const formData = new FormData();

        formData.append("user_photo", userBlob, "human.png");
        formData.append("product_photo", productBlob, "garment.png");
        formData.append("category", activeRequest.category);
        formData.append("note", activeRequest.note);

        const apiResponse = await fetch("/api/tryon", {
          method: "POST",
          body: formData
        });
        const data = await apiResponse.json();

        if (!apiResponse.ok) {
          throw new Error(data.error ?? "Replicate try-on failed.");
        }

        const nextRequest = {
          ...activeRequest,
          status: "succeeded" as const,
          resultUrl: data.resultUrl,
          provider: data.provider,
          latencyMs: data.latencyMs
        };

        window.localStorage.setItem(`chuandajing_request_${requestId}`, JSON.stringify(nextRequest));
        setRequest(nextRequest);
        setStatus("succeeded");
        setProgress(100);
      } catch (error) {
        const rawMessage = error instanceof Error ? error.message : "Unknown try-on error.";
        const isBillingOrRateLimit =
          rawMessage.includes("429") ||
          rawMessage.toLowerCase().includes("payment method") ||
          rawMessage.toLowerCase().includes("rate limit") ||
          rawMessage.toLowerCase().includes("billing");
        const nextRequest = {
          ...activeRequest,
          status: "failed" as const,
          errorMessage: isBillingOrRateLimit
            ? "Replicate 限流或未绑定付款方式。请先绑定 Billing，或等待 1 分钟后只提交一次。"
            : rawMessage
        };

        window.localStorage.setItem(`chuandajing_request_${requestId}`, JSON.stringify(nextRequest));
        setRequest(nextRequest);
        setStatus("failed");
        setProgress(100);
      }
    }

    runTryOn();

    return () => {
      window.clearInterval(progressTimer);
    };
  }, [request, requestId, status]);

  if (!request) {
    return (
      <section className="page-hero">
        <p className="eyebrow">请求不存在</p>
        <h1>没有找到这次试穿记录</h1>
        <p>请从开始体验页重新提交一次模拟试穿。</p>
        <Link className="button primary" href="/start">
          返回开始体验
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">试穿结果</p>
        <h1>{status === "succeeded" ? "真实试穿已完成" : status === "failed" ? "试穿失败" : "Replicate 生成中"}</h1>
        <p>请求编号：{requestId}</p>
      </section>

      <section className="section result-grid">
        <article className="status-panel">
          <h2>{progress}%</h2>
          <p>
            {status === "succeeded"
              ? `已通过 ${request.provider ?? "Replicate"} 生成真实结果。`
              : status === "failed"
                ? request.errorMessage ?? "生成失败，请检查 token、Billing 或图片格式。"
                : "正在调用 Replicate IDM-VTON，通常需要十几秒。"}
          </p>
          <ul className="status-list">
            <li>
              <span className="dot active" />
              已创建请求
            </li>
            <li>
              <span className={`dot ${progress >= 45 ? "active" : ""}`} />
              生成处理中
            </li>
            <li>
              <span className={`dot ${status === "succeeded" ? "active" : ""}`} />
              真实 API 生成
            </li>
          </ul>
          <p>服装类型：{request.category}</p>
          <p>试穿商品：{request.productOption}</p>
          {request.latencyMs ? <p>耗时：{Math.round(request.latencyMs / 1000)} 秒</p> : null}
          {request.uploadWarnings?.length ? <p>图片提示：{request.uploadWarnings.join(" / ")}</p> : null}
          {request.note ? <p>备注：{request.note}</p> : null}
          <div className="hero-actions">
            <Link className="button primary" href="/start">
              继续试穿
            </Link>
            {status === "failed" ? (
              <button className="primary" type="button" onClick={retryTryOn}>
                重新生成
              </button>
            ) : null}
            <Link className="button light" href="/success">
              查看提交成功页
            </Link>
          </div>
        </article>

        <article className="status-panel preview-panel">
          <h2>你上传的人像</h2>
          {request.userPhotoPreview ? (
            <img className="result-image" src={request.userPhotoPreview} alt="你上传的人像" />
          ) : (
            <div className="upload-box">没有读取到人像预览</div>
          )}
        </article>

        <article className="status-panel preview-panel">
          <h2>试穿商品图</h2>
          {request.productPhotoPreview ? (
            <img className="result-image" src={request.productPhotoPreview} alt="试穿商品图" />
          ) : (
            <div className="upload-box">没有读取到商品图预览</div>
          )}
        </article>

        <article className="status-panel api-needed-panel">
          <h2>真实试穿结果</h2>
          {request.resultUrl ? (
            <img className="result-image" src={request.resultUrl} alt="Replicate AI 试穿结果" />
          ) : (
            <div className="empty-result">
              <strong>{status === "failed" ? "生成失败" : "正在等待 Replicate"}</strong>
              <p>{status === "failed" ? request.errorMessage : "生成完成后，这里会显示真实 result_url。"}</p>
              <p>如果提示 Billing，请先在 Replicate 绑定付款方式。</p>
            </div>
          )}
        </article>
      </section>
    </>
  );
}
