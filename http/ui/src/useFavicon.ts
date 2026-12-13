import { Ref, watch } from "vue";

const icon = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="3" fill="${color}"/></svg>`,
  )}`;

const healthyIcon = icon("#198754");
const unhealthyIcon = icon("#dc3545");

export const useFavicon = (isHealthy: Ref<boolean>) => {
  watch(
    isHealthy,
    (value) => {
      const faviconNode = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (faviconNode) faviconNode.href = value ? healthyIcon : unhealthyIcon;
    },
    { immediate: true },
  );
};
