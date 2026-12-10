const lidoClusterPrefix = 'https://ipfs-primary-cluster.lido.fi/ipfs/';
const filebasePrefix = 'https://ipfs.filebase.io/ipfs/';
const pinataPrefix = 'https://gateway.pinata.cloud/ipfs/';

export const getIpfsUrls = (cid: string): string[] => [
  `${lidoClusterPrefix}${cid}`,
  `${filebasePrefix}${cid}`,
  `${pinataPrefix}${cid}`,
];

// the cluster gateway serves only our own pins, so links to arbitrary CIDs go to a public gateway
export const getIpfsUrl = (cid: string) => `${filebasePrefix}${cid}`;
