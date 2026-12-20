export function promptEquiv(d, whPerPrompt, { videoWh = d.video_tv_wh_hr } = {}) {
  const promptsPerVideoHr = videoWh / Math.max(0.05, whPerPrompt);
  const promptsPerToast = d.toast_wh / Math.max(0.05, whPerPrompt);
  return { whPerPrompt, videoWh, promptsPerVideoHr, promptsPerToast };
}
