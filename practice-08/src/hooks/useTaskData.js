import { useEffect, useRef, useState } from 'react';
export function useTaskData({ api, filters }) {
  const [snapshot, setSnapshot] = useState({ tasks: [], categories: [], meta: { total: 0 } });
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [mutationError, setMutationError] = useState(null);
  const [pending, setPending] = useState(false);
  const [revision, setRevision] = useState(0);

  const mutationRef = useRef(null);
  const mountedRef = useRef(false);

  const { q, completed, priority, categoryId } = filters;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      mutationRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    setStatus('loading');
    setError(null);
    async function load() {
      try {
        const result = await api.loadInitialData(
          { q, completed, priority, categoryId },
          { signal: controller.signal },
        );
        if (!active) return;
        setSnapshot(result);
        setError(null);
        setStatus('ready');
      } catch (loadError) {
        if (!active) return;
        setError(loadError);
        setStatus('error');
      }
    }
    void load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [api, q, completed, priority, categoryId, revision]);

  async function mutate(operation) {
    if (!mountedRef.current || mutationRef.current) return false;

    const controller = new AbortController();
    mutationRef.current = controller;
    setPending(true);
    setMutationError(null);

    try {
      await operation({ signal: controller.signal });
      if (!mountedRef.current || controller.signal.aborted) return false;
      setRevision(previous => previous + 1);
      return true;
    } catch (mutateError) {
      if (mountedRef.current && !controller.signal.aborted) setMutationError(mutateError);
      return false;
    } finally {
      if (mutationRef.current === controller) mutationRef.current = null;
      if (mountedRef.current) setPending(false);
    }
  }

  return {
    snapshot, status, error, mutationError, pending,
    refresh() {
      setRevision(previous => previous + 1);
    },
    saveTask(id, value) {
      return mutate(options => (id === null ? api.createTask(value, options) : api.updateTask(id, value, options)));
    },
    toggleTask(task) {
      return mutate(options => api.setTaskCompleted(task.id, !task.completed, options));
    },
    deleteTask(id) {
      return mutate(options => api.deleteTask(id, options));
    },
    resetData() {
      return mutate(options => api.resetDemoData(options));
    },
  };
}
