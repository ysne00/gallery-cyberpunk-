import { useEffect, useState } from 'react';
import * as ML from 'expo-media-library';

export function usePhotos(limit = 400) {
  const [perm, request] = ML.usePermissions({ granularPermissions: ['photo'] });
  const [assets, setAssets] = useState<ML.Asset[]>([]);
  useEffect(() => {
    if (!perm?.granted) return;
    ML.getAssetsAsync({ first: limit, mediaType: 'photo', sortBy: [[ML.SortBy.creationTime, false]] }).then(r => setAssets(r.assets));
  }, [perm?.granted]);
  return { perm, request, assets };
}
