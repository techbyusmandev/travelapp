export function getFilteredBucket(filterBucket, bucketList) {
  const filteredBucket = () => {
    if (filterBucket === "all") return bucketList;
    return bucketList.slice().filter((q) => q.status === filterBucket);
  };
  const result = filteredBucket();
  return result;
}
