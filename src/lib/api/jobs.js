const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export const getCompanyJobs = async (companyId, status = 'active') => {
    if (!baseUrl) throw new Error('Set NEXT_PUBLIC_BASE_URL to the jobs API origin.');
    const url = new URL('/api/jobs', baseUrl);
    url.search = new URLSearchParams({ companyId, status }).toString();
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Jobs API returned HTTP ${response.status}`);
    return response.json();
};
