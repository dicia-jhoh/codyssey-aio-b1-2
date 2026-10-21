import { useCallback, useEffect, useState } from 'react';
import { useRepository } from '../context/RepositoryContext.jsx';

// 상세 1건. 라우트 파라미터 id 가 바뀌면(다른 책으로 이동) 의존성 배열이 바뀌어 다시 요청한다.
//   status: 'loading' → 'success' | 'notfound' | 'error'
export function useItemDetail(id) {
  const repository = useRepository();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    setStatus('loading');
    setError(null);
    setItem(null);
    repository
      .get(id)
      .then((book) => {
        if (ignore) return;
        setItem(book);
        setStatus(book ? 'success' : 'notfound');
      })
      .catch((err) => {
        if (ignore) return;
        setError(err);
        setStatus('error');
      });
    return () => {
      ignore = true;
    };
  }, [repository, id, reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return { item, status, error, reload };
}
