export const dispatchEvent = (eventName: string, detail: object) => {
  const event = new CustomEvent(eventName, { detail });
  window.dispatchEvent(event);
};