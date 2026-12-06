export function requestAccess(worker, action, fields = {}) {
  if (!worker) return Promise.reject(new Error('No active sign-in worker.'));
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => {
      channel.port1.close();
      reject(new Error('Sign-in service timed out.'));
    }, 15_000);
    channel.port1.onmessage = event => {
      clearTimeout(timer);
      channel.port1.close();
      resolve(event.data);
    };
    worker.postMessage({ action, ...fields }, [channel.port2]);
  });
}
