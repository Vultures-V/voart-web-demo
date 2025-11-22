
export const resolveIpfsUrl = (url: string): string => {
  if (!url) return '';
  // Check if the URL starts with ipfs:// and replace it with a public gateway
  if (url.startsWith('ipfs://')) {
    return url.replace('ipfs://', 'https://ipfs.io/ipfs/');
  }
  return url;
};
