async function request(url, options = {}) {
    const res = await fetch(url, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    });
    if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Erreur ${res.status}`);
    }
    return res.status === 204 ? null : res.json();
}

export const api = {
    list: () => request('/api/tasks'),
    create: data => request('/api/tasks', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => request(`/api/tasks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    remove: id => request(`/api/tasks/${id}`, { method: 'DELETE' }),
};
