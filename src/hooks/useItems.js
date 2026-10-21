import { useCallback, useEffect, useState } from 'react';
import { useRepository } from '../context/RepositoryContext.jsx';

// 목록 데이터 + 요청 상태. 화면은 status 하나만 보고 로딩/에러/성공을 고른다.
//   status: 'loading' → 'success' | 'error'
export function useItems() {
  const repository = useRepository();
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // [repository, reloadKey] 가 바뀔 때마다(=처음 그려질 때, 「다시 시도」를 눌렀을 때) 다시 요청한다.
  useEffect(() => {
    let ignore = false; // 화면이 사라지거나 새 요청이 시작되면 늦게 온 옛 응답을 버린다
    setStatus('loading');
    setError(null);
    repository
      .list()
      .then((books) => {
        if (ignore) return;
        setItems(books);
        setStatus('success');
      })
      .catch((err) => {
        if (ignore) return;
        setError(err);
        setStatus('error');
      });
    return () => {
      ignore = true;
    };
  }, [repository, reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return { items, status, error, reload };
}
