const STORAGE_KEY = 'armazem_distribuicao_demo_v1';
const STORE_LIST = [
    { id: 'centro', name: 'Loja Botafogo', neighborhood: 'Centro' },
    { id: 'norte', name: 'Loja Copacabana', neighborhood: 'Jardim Norte' },
    { id: 'sul', name: 'Loja Ipanema', neighborhood: 'Vila Sul' },
    { id: 'leste', name: 'Loja Leblon', neighborhood: 'Parque Leste' }
];
const STATUS_LABELS = {
    draft: 'Rascunho',
    separating: 'Em separação',
    shipped: 'Enviada',
    received: 'Recebida',
    cancelled: 'Cancelada'
};
const VIEW_LABELS = {
    dashboard: 'Visão geral',
    inventory: 'Estoque central',
    stores: 'Lojas',
    'store-detail': 'Estoque da loja',
    transfers: 'Transferências',
    requests: 'Solicitações',
    counts: 'Contagens semanais',
    movements: 'Movimentações',
    reports: 'Relatórios'
};

// Dados demonstrativos usados no modo local e como opção de carga inicial do banco compartilhado.
function createDemoState() {
    const products = [
        { id: 'p-cafe', name: 'Café torrado 500 g', category: 'Mercearia', unit: 'pacote', minStock: 1, stock: { central: 9, centro: 2, norte: 3, sul: 4, leste: 4 } },
        { id: 'p-acucar', name: 'Açúcar refinado 1 kg', category: 'Mercearia', unit: 'pacote', minStock: 1, stock: { central: 10, centro: 8, norte: 2, sul: 2, leste: 1 } },
        { id: 'p-toalha', name: 'Papel Toalha', category: 'Limpeza', unit: 'fardo', minStock: 2, stock: { central: 32, centro: 30, norte: 2, sul: 2, leste: 2 } },
        { id: 'p-feijao', name: 'Capsulas Nescafe', category: 'Mercearia', unit: 'caixa', minStock: 1, stock: { central: 14, centro: 10, norte: 1, sul: 2, leste: 1 } },
        { id: 'p-leite', name: 'Capsulas Cafe expresso', category: 'Mercearia', unit: 'caixa', minStock: 0, stock: { central: 15, centro: 16, norte: 0, sul: 0, leste: 0 } },
        { id: 'p-detergente', name: 'Detergente 5lts', category: 'Limpeza', unit: 'unidade', minStock: 1, stock: { central: 18, centro: 20, norte: 1, sul: 2, leste: 1 } },
        { id: 'p-sabonete', name: 'Sabonete Liquido 5lts', category: 'Limpeza', unit: 'unidade', minStock: 1, stock: { central: 11, centro: 8, norte: 1, sul: 2, leste: 1 } },
        { id: 'p-papel', name: 'Papel higiênico interfolhado', category: 'Higiene', unit: 'caixa', minStock: 1, stock: { central: 13, centro: 13, norte: 1, sul: 1, leste: 1 } },
        { id: 'p-sashe', name: 'Açucar sashe', category: 'Mercearia', unit: 'caixa', minStock: 1, stock: { central: 58, centro: 5, norte: 1, sul: 1, leste: 1 } },
        { id: 'p-adocante', name: 'Adoçante Liquído', category: 'Mercearia', unit: 'unidade', minStock: 1, stock: { central: 17, centro: 6, norte: 1, sul: 3, leste: 1 } },
        { id: 'p-adocanteempo', name: 'Adoçante em pó', category: 'Mercearia', unit: 'caixa', minStock: 1, stock: { central: 8, centro: 10, norte: 1, sul: 1, leste: 1 } },
        { id: 'p-faca', name: 'Faca Descartável', category: 'Utilidades', unit: 'pacote', minStock: 1, stock: { central: 4, centro: 7, norte: 0, sul: 0, leste: 0 } },
        { id: 'p-colher', name: 'colher Descartável', category: 'Utilidades', unit: 'pacote', minStock:1, stock: { central: 4, centro: 7, norte: 2, sul: 1, leste: 2 } },
        { id: 'p-garfo', name: 'Garfo Descartável', category: 'Utilidades', unit: 'pacote', minStock: 6, stock: { central: 4, centro: 7, norte: 5, sul: 2, leste: 0 } },
        { id: 'p-prato', name: 'Prato Descartável', category: 'Utilidades', unit: 'pacote', minStock: 6, stock: { central: 6, centro: 7, norte: 5, sul: 1, leste: 0 } },
        { id: 'p-copo', name: 'copo Descartável', category: 'Utilidades', unit: 'pacote', minStock:1, stock: { central: 4, centro: 7, norte: 2, sul: 1, leste: 2 } },
        { id: 'p-guardanapo', name: 'Guardanapo de papel', category: 'Utilidades', unit: 'pacote', minStock: 6, stock: { central: 10, centro: 7, norte: 5, sul: 0, leste: 0 } },
        { id: 'p-mexedor_cafe', name: 'Mexedor de café', category: 'Utilidades', unit: 'pacote', minStock: 6, stock: { central: 4, centro: 0, norte: 0, sul: 0, leste: 1 } },
        { id: 'p-Filtro_cafe', name: 'Filtro café N4', category: 'Utilidades', unit: 'pacote', minStock: 6, stock: { central: 4, centro: 7, norte: 2, sul: 1, leste: 0 } },
        { id: 'p-Alcool', name: 'Alcool', category: 'Utilidades', unit: 'pacote', minStock: 6, stock: { central: 16, centro: 7, norte: 4, sul: 1, leste: 2 } },
        { id: 'p-cloro', name: 'Alvejante cloro', category: 'Utilidades', unit: 'pacote', minStock: 6, stock: { central: 15, centro: 7, norte: 1, sul: 3, leste: 1 } },
        { id: 'p-desifetante', name: 'Desifetante', category: 'Utilidades', unit: 'pacote', minStock: 6, stock: { central: 20, centro: 7, norte: 1, sul: 1, leste: 1 } },
        { id: 'p-Bom_ar', name: 'Bom Ar', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 19, centro: 7, norte: 51, sul: 1, leste: 2 } },
        { id: 'p-neutralizador', name: 'Neutralizador', category: 'limpeza', unit: 'unidade', minStock:1, stock: { central: 4, centro: 7, norte: 2, sul: 1, leste: 2 } },
        { id: 'p-esponja', name: 'Esponja Louças', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 20, centro: 7, norte: 51, sul: 2, leste: 1 } },
        { id: 'p-flanelas', name: 'Flanelas', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 60, centro: 7, norte: 53, sul: 2, leste: 0 } },
        { id: 'p-limpa_vidros', name: 'Limpa Vidros', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 16, centro: 7, norte: 1, sul: 2, leste: 0 } },
        { id: 'p-lustra_moveis', name: 'Lustra moveis', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 14, centro: 7, norte: 3, sul: 4, leste: 1 } },
        { id: 'p-pano_chao', name: 'Pano de chão', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 30, centro: 7, norte: 3, sul: 2, leste: 2 } },
        { id: 'p-pano_prato', name: 'Pano de prato', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 4, centro: 7, norte: 2, sul: 1, leste: 0 } },
        { id: 'p-perfex', name: 'Perfex', category: 'Limpeza', unit: 'pacote', minStock: 6, stock: { central: 5, centro: 7, norte: 4, sul: 1, leste: 2 } },
        { id: 'p-pedras_sanitarias', name: 'Pedras sanitarias', category: 'Limpeza', unit: 'caixa', minStock: 6, stock: { central: 61, centro: 7, norte: 3, sul: 0, leste: 4 } },
        { id: 'p-saco40', name: 'Saco de lixo 40lts', category: 'Limpeza', unit: 'pacote', minStock: 6, stock: { central: 9, centro: 7, norte: 2, sul: 2, leste: 1 } },
        { id: 'p-saco60', name: 'Saco de lixo 60lts', category: 'Limpeza', unit: 'pacote', minStock: 6, stock: { central: 9, centro: 7, norte: 2, sul: 3, leste: 1 } },
        { id: 'p-saco100', name: 'Saco de lixo 100lts', category: 'Limpeza', unit: 'pacote', minStock: 6, stock: { central: 9, centro: 7, norte: 1, sul: 1, leste: 1 } },
        { id: 'p-sapolio_cremoso', name: 'Sapolio Cremoso', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 9, centro: 7, norte: 1, sul: 1, leste: 1 } },
        { id: 'p-sapolio_cloro', name: 'Sapolio cloro', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 23, centro: 7, norte: 0, sul: 0, leste: 1 } },
        { id: 'p-veja', name: 'Veja multiuso', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 25, centro: 7, norte: 1, sul: 1, leste: 1 } },
        { id: 'p-baigon', name: 'Baigon sbp', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 18, centro: 7, norte: 1, sul: 2, leste: 0 } },
        { id: 'p-nylon', name: 'Vassoura nylon', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 4, centro: 7, norte: 1, sul: 1, leste: 0 } },
        { id: 'p-piacaba', name: 'Vassoura Piaçaba', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 2, centro: 7, norte: 1, sul: 1, leste: 0 } },
        { id: 'p-rodo', name: 'Rodo', category: 'Limpeza', unit: 'unidade', minStock: 6, stock: { central: 2, centro: 7, norte: 1, sul: 1, leste: 0 } },

    ].map((product) => ({ ...product, unitCost: null }));
    const today = new Date();
    const daysAgo = (days) => {
        const date = new Date(today);
        date.setDate(date.getDate() - days);
        return date.toISOString();
    };
    const movements = [
        { id: 'm-1', createdAt: daysAgo(0), type: 'recebimento', productId: 'p-cafe', quantity: 18, from: 'Estoque central', to: 'Loja Botafogo', note: 'Reposição concluída' },
        { id: 'm-2', createdAt: daysAgo(0), type: 'ajuste', productId: 'p-feijao', quantity: -2, from: 'Estoque central', to: 'Estoque central', note: 'Avaria identificada na conferência' },
        { id: 'm-3', createdAt: daysAgo(1), type: 'separacao', productId: 'p-detergente', quantity: 12, from: 'Estoque central', to: 'Loja Copacabana', note: 'Transferência em separação' },
        { id: 'm-4', createdAt: daysAgo(2), type: 'recebimento', productId: 'p-sashe', quantity: 10, from: 'Estoque central', to: 'Loja Ipanema', note: 'Reposição concluída' },
        { id: 'm-5', createdAt: daysAgo(3), type: 'ajuste', productId: 'p-toalha', quantity: 24, from: 'Fornecedor', to: 'Estoque central', note: 'Entrada de compra' }
    ];
    return {
        products,
        stores: STORE_LIST.map((store) => ({ ...store })),
        transfers: [
            { id: 'TR-1048', productId: 'p-detergente', storeId: 'norte', quantity: 12, status: 'separating', createdAt: daysAgo(1), notes: 'Reposição semanal', receivedQuantity: null },
            { id: 'TR-1047', productId: 'p-sashe', storeId: 'sul', quantity: 10, status: 'received', createdAt: daysAgo(2), notes: '', receivedQuantity: 10 },
            { id: 'TR-1046', productId: 'p-papel', storeId: 'leste', quantity: 8, status: 'shipped', createdAt: daysAgo(0), notes: 'Prioridade para a loja', receivedQuantity: null },
            { id: 'TR-1045', productId: 'p-acucar', storeId: 'centro', quantity: 6, status: 'draft', createdAt: daysAgo(0), notes: '', receivedQuantity: null }
        ],
        movements,
        nextTransferNumber: 1049
    };
}

// Recupera o estado deste navegador e completa produtos/lojas adicionados em versões posteriores.
function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return createDemoState();
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.products) || !Array.isArray(parsed.transfers) || !Array.isArray(parsed.movements)) {
        throw new Error('Os dados locais do estoque estão em um formato inválido.');
    }
    const seeds = createDemoState();
    parsed.stores = STORE_LIST.map((store) => {
        const existing = Array.isArray(parsed.stores) && parsed.stores.find((item) => item.id === store.id);
        return existing ? { ...existing, ...store } : { ...store };
    });
    const existingIds = new Set(parsed.products.map((product) => product.id));
    const existingNames = new Set(parsed.products.map((product) => product.name.toLocaleLowerCase('pt-BR')));
    seeds.products.forEach((product) => {
        if (!existingIds.has(product.id) && !existingNames.has(product.name.toLocaleLowerCase('pt-BR'))) {
            parsed.products.push(JSON.parse(JSON.stringify(product)));
        }
    });
    parsed.products.forEach((product) => {
        const stock = product.stock || {};
        product.stock = {
            central: Number(stock.central || 0),
            ...Object.fromEntries(parsed.stores.map((store) => [store.id, Number(stock[store.id] || 0)]))
        };
        normalizeProductCost(product);
    });
    if (JSON.stringify(parsed) !== saved) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }
    return parsed;
}

function normalizeProductCost(product) {
    if (product.unitCost === undefined || product.unitCost === null || product.unitCost === '') {
        const changed = product.unitCost !== null;
        product.unitCost = null;
        return changed;
    }
    const unitCost = Number(product.unitCost);
    if (!Number.isFinite(unitCost) || unitCost < 0) {
        throw new Error(`Custo unitário inválido para ${product.name || product.id}.`);
    }
    const changed = product.unitCost !== unitCost;
    product.unitCost = unitCost;
    return changed;
}

function hasSupabaseConfig() {
    const config = window.SUPABASE_CONFIG || {};
    return Boolean(String(config.url || '').trim() && String(config.anonKey || '').trim());
}

let state = hasSupabaseConfig() ? createDemoState() : loadState();
let currentView = 'dashboard';
let searchTerm = '';
let stockLocation = 'central';
let selectedStoreId = STORE_LIST[0].id;
let transferStatusFilter = 'all';
let transferStoreFilter = 'all';
let movementTypeFilter = 'all';
let supabaseClient = null;
let sharedReady = false;
let sharedRevision = 0;
let lastRemoteState = null;
let saveQueue = Promise.resolve();
let saveBlocked = false;
let syncInProgress = false;
let syncTimer = null;
let currentRole = 'admin';
let requesterStoreId = '';
let requestCatalog = [];
let stockroomRequests = [];
let stockroomCounts = [];

// Funções auxiliares usadas pelos renderizadores e pelas validações de estoque.
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));
const formatNumber = (value) => new Intl.NumberFormat('pt-BR').format(value);
const formatCurrency = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
const formatDate = (value, includeTime = false) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '—';
    return new Intl.DateTimeFormat('pt-BR', includeTime
        ? { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }
        : { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
};
const productById = (id) => state.products.find((product) => product.id === id);
const storeById = (id) => state.stores.find((store) => store.id === id);
const locationName = (id) => id === 'central' ? 'Estoque central' : storeById(id)?.name || id;
const productTotal = (product) => Object.values(product.stock).reduce((sum, quantity) => sum + Number(quantity || 0), 0);
const productUnitCost = (product) => product.unitCost === null || product.unitCost === undefined || product.unitCost === ''
    ? null
    : Number.isFinite(Number(product.unitCost)) && Number(product.unitCost) >= 0 ? Number(product.unitCost) : null;
const productLocationValue = (product, location) => {
    const unitCost = productUnitCost(product);
    return unitCost === null ? null : Number(product.stock[location] || 0) * unitCost;
};
const totalStockValue = (products = state.products) => products.reduce((sum, product) => {
    const unitCost = productUnitCost(product);
    return sum + (unitCost === null ? 0 : productTotal(product) * unitCost);
}, 0);
const productsMissingCost = (products = state.products) => products.filter((product) => (
    productUnitCost(product) === null && productTotal(product) > 0
)).length;
const sumLocationStock = (location) => state.products.reduce((sum, product) => sum + Number(product.stock[location] || 0), 0);
const isLowStock = (product, location) => Number(product.stock[location] || 0) <= Number(product.minStock || 0);
const reservedQuantity = (productId) => state.transfers
    .filter((transfer) => transfer.productId === productId && ['separating', 'shipped'].includes(transfer.status))
    .reduce((sum, transfer) => sum + Number(transfer.quantity), 0);
const availableQuantity = (productId) => Math.max(0, Number(productById(productId)?.stock.central || 0) - reservedQuantity(productId));
const matchesSearch = (...values) => {
    if (!searchTerm.trim()) return true;
    const query = searchTerm.trim().toLocaleLowerCase('pt-BR');
    return values.some((value) => String(value ?? '').toLocaleLowerCase('pt-BR').includes(query));
};

function copyState(value) {
    return JSON.parse(JSON.stringify(value));
}

// No modo compartilhado, enfileira gravações e usa a revisão esperada para evitar sobrescrever outra sessão.
async function persist() {
    if (!sharedReady) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        return true;
    }
    if (saveBlocked) {
        if (lastRemoteState) state = copyState(lastRemoteState);
        render();
        showToast('A sincronização foi interrompida. Atualize a página antes de continuar.', 'error');
        return false;
    }

    const snapshot = copyState(state);
    syncInProgress = true;
    const operation = saveQueue.then(async () => {
        try {
            if (saveBlocked) {
                if (lastRemoteState) state = copyState(lastRemoteState);
                render();
                return false;
            }
            const { data, error } = await supabaseClient.rpc('save_stockroom_state', {
                p_state: snapshot,
                p_expected_revision: sharedRevision
            });
            if (error) throw error;

            sharedRevision = Number(data);
            lastRemoteState = copyState(snapshot);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
            return true;
        } catch (error) {
            saveBlocked = true;
            let data = null;
            let readError = null;
            try {
                const result = await supabaseClient
                    .from('stockroom_state')
                    .select('state, revision')
                    .eq('id', 'main')
                    .single();
                data = result.data;
                readError = result.error;
            } catch (loadError) {
                readError = loadError;
            }
            if (!readError && data) {
                state = data.state;
                sharedRevision = Number(data.revision);
                lastRemoteState = copyState(data.state);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
                render();
            } else if (lastRemoteState) {
                state = copyState(lastRemoteState);
                render();
            }
            showToast(
                readError
                    ? 'Não foi possível salvar no banco. Atualize a página antes de continuar.'
                    : 'Outra sessão alterou o estoque. Os dados mais recentes foram carregados; atualize antes de editar.',
                'error'
            );
            console.error('Falha ao sincronizar o estoque compartilhado:', error);
            return false;
        } finally {
            syncInProgress = false;
        }
    });
    saveQueue = operation.catch(() => false);
    return operation;
}

function showAuthGate(message = '') {
    document.getElementById('auth-gate').hidden = false;
    document.getElementById('app-shell').hidden = true;
    document.getElementById('auth-message').textContent = message;
    document.body.classList.remove('shared-mode');
}

// Atualiza os elementos fixos da interface depois que a sessão compartilhada foi carregada.
function showSharedWorkspace(email) {
    document.getElementById('auth-gate').hidden = true;
    document.getElementById('app-shell').hidden = false;
    document.body.classList.add('shared-mode');
    document.getElementById('connection-pill').innerHTML = '<span></span> BANCO CONECTADO';
    const requester = currentRole === 'requester';
    document.body.classList.toggle('requester-mode', requester);
    document.getElementById('data-mode-banner').innerHTML = requester
        ? `<span>✓</span><div><strong>${escapeHTML(locationName(requesterStoreId))}:</strong> envie pedidos, contagens semanais e acompanhe as respostas do administrador.</div>`
        : '<span>✓</span><div><strong>Estoque compartilhado:</strong> as alterações são salvas no Supabase e ficam disponíveis para os usuários autorizados.</div>';
    document.getElementById('storage-note').innerHTML = requester
        ? `<span class="note-icon">✓</span><div><strong>Solicitante</strong><p>${escapeHTML(locationName(requesterStoreId))}</p></div>`
        : '<span class="note-icon">✓</span><div><strong>Banco compartilhado</strong><p>Dados visíveis para as contas autorizadas.</p></div>';
    const caption = document.querySelector('.demo-caption');
    if (caption) caption.textContent = 'Estoque compartilhado · mudanças de outras sessões são atualizadas automaticamente.';
    document.getElementById('signout-button').hidden = false;
    document.querySelector('.reset-link').hidden = true;
    const requestsLink = document.querySelector('.nav-link[data-view="requests"]');
    requestsLink.hidden = false;
    document.querySelectorAll('.navigation .nav-link').forEach((link) => {
        link.hidden = requester && link !== requestsLink;
    });
    const profile = document.querySelector('.profile > span:nth-child(2)');
    profile.innerHTML = `<strong>${requester ? 'Solicitante' : 'Administrador'}</strong><small>${escapeHTML(email || 'Conta compartilhada')}</small>`;
    document.querySelector('.avatar').textContent = (email || 'U').trim().charAt(0).toUpperCase();
}

// Mantém a lista de lojas e incorpora produtos novos sem substituir os saldos já salvos.
function mergeCodeCatalog() {
    let changed = false;
    const seed = createDemoState();
    const currentStores = Array.isArray(state.stores) ? state.stores : [];
    state.stores = STORE_LIST.map((store) => {
        const existing = currentStores.find((item) => item.id === store.id);
        if (!existing || existing.name !== store.name || existing.neighborhood !== store.neighborhood) changed = true;
        return existing ? { ...existing, ...store } : { ...store };
    });

    const existingIds = new Set(state.products.map((product) => product.id));
    const existingNames = new Set(state.products.map((product) => product.name.toLocaleLowerCase('pt-BR')));
    seed.products.forEach((product) => {
        if (!existingIds.has(product.id) && !existingNames.has(product.name.toLocaleLowerCase('pt-BR'))) {
            state.products.push(copyState(product));
            existingIds.add(product.id);
            existingNames.add(product.name.toLocaleLowerCase('pt-BR'));
            changed = true;
        }
    });
    state.products.forEach((product) => {
        if (normalizeProductCost(product)) changed = true;
        if (!product.stock) product.stock = { central: 0 };
        state.stores.forEach((store) => {
            if (!(store.id in product.stock)) {
                product.stock[store.id] = 0;
                changed = true;
            }
        });
    });
    return changed;
}

// Confere a permissão, carrega/inicializa o estado remoto e só então abre a área compartilhada.
async function openSharedWorkspace(session) {
    const { data: membership, error: membershipError } = await supabaseClient
        .from('stockroom_members')
        .select('user_id, role, store_id')
        .eq('user_id', session.user.id)
        .maybeSingle();
    if (membershipError) throw membershipError;
    if (!membership) {
        throw new Error('Esta conta ainda não tem permissão. Peça ao administrador para autorizar seu e-mail.');
    }
    currentRole = membership.role;
    requesterStoreId = membership.store_id || '';
    if (currentRole === 'requester') {
        if (!STORE_LIST.some((store) => store.id === requesterStoreId)) {
            throw new Error('Esta conta solicitante não está vinculada a uma loja válida.');
        }
        state = createDemoState();
        const { data: catalog, error: catalogError } = await supabaseClient.rpc('get_stockroom_request_catalog');
        if (catalogError) throw catalogError;
        requestCatalog = Array.isArray(catalog) ? catalog : [];
        await refreshStockroomRequests();
        await refreshStockroomCounts();
        currentView = 'requests';
        render();
        showSharedWorkspace(session.user?.email);
        return;
    }
    if (currentRole !== 'admin') {
        throw new Error('O perfil desta conta não é válido. Peça ao administrador para revisar seu acesso.');
    }
    requesterStoreId = '';

    const { data: existingState, error: readError } = await supabaseClient
        .from('stockroom_state')
        .select('id')
        .eq('id', 'main')
        .maybeSingle();
    if (readError) throw readError;
    if (!existingState && !window.confirm(
        'Este projeto compartilhado ainda não tem dados. Deseja inicializá-lo com os itens e saldos que estão carregados neste navegador? Os usuários autorizados poderão ver esses dados.'
    )) {
        showAuthGate('O banco compartilhado ainda não foi inicializado. Entre novamente quando quiser escolher os dados iniciais.');
        return;
    }
    if (!existingState) state = loadState();

    const { data, error } = await supabaseClient.rpc('initialize_stockroom_state', {
        p_initial_state: state
    });
    if (error) throw error;
    const row = Array.isArray(data) ? data[0] : data;
    if (!row || !row.app_state || !Number.isFinite(Number(row.revision))) {
        throw new Error('O banco não retornou o estado do estoque.');
    }

    state = row.app_state;
    sharedRevision = Number(row.revision);
    lastRemoteState = copyState(state);
    sharedReady = true;
    saveBlocked = false;
    saveQueue = Promise.resolve();

    if (mergeCodeCatalog()) {
        await persist();
    }

    await refreshStockroomCounts();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    render();
    showSharedWorkspace(session.user?.email);

    if (syncTimer) window.clearInterval(syncTimer);
    syncTimer = window.setInterval(refreshSharedState, 12000);
}

// Consulta periodicamente a revisão remota e atualiza a tela quando outra sessão salvou mudanças.
async function refreshSharedState() {
    if (!sharedReady || syncInProgress || saveBlocked) return;
    const { data, error } = await supabaseClient
        .from('stockroom_state')
        .select('state, revision')
        .eq('id', 'main')
        .single();
    if (error) {
        console.warn('Não foi possível atualizar o estoque compartilhado:', error.message);
        return;
    }
    if (Number(data.revision) <= sharedRevision) return;

    state = data.state;
    sharedRevision = Number(data.revision);
    lastRemoteState = copyState(state);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    render();
}

function showLocalWorkspace() {
    currentRole = 'admin';
    requesterStoreId = '';
    document.body.classList.remove('requester-mode');
    document.getElementById('auth-gate').hidden = true;
    document.getElementById('app-shell').hidden = false;
    document.getElementById('signout-button').hidden = true;
    document.querySelector('.nav-link[data-view="requests"]').hidden = true;
    document.querySelectorAll('.navigation .nav-link').forEach((link) => {
        if (link.dataset.view !== 'requests') link.hidden = false;
    });
    document.querySelector('.nav-link[data-view="counts"]').hidden = true;
    document.querySelector('.reset-link').hidden = false;
    document.getElementById('connection-pill').innerHTML = '<span></span> MODO LOCAL';
    document.getElementById('data-mode-banner').innerHTML =
        '<span>ⓘ</span><div><strong>Modo local:</strong> as alterações são salvas apenas neste navegador. Configure o Supabase para compartilhar o estoque com a equipe.</div>';
    document.getElementById('storage-note').innerHTML =
        '<span class="note-icon">i</span><div><strong>Modo de armazenamento local</strong><p>Este navegador ainda não está conectado ao estoque compartilhado.</p></div>';
    const profile = document.querySelector('.profile > span:nth-child(2)');
    profile.innerHTML = '<strong>Dados locais</strong><small>Somente neste navegador</small>';
    document.querySelector('.avatar').textContent = 'LO';
    document.body.classList.remove('shared-mode');
    render();
}

// Sem credenciais do Supabase, inicia o armazenamento local; com credenciais, exige autenticação.
async function initializeApp() {
    const config = window.SUPABASE_CONFIG || {};
    const url = String(config.url || '').trim();
    const anonKey = String(config.anonKey || '').trim();
    if (!url || !anonKey) {
        showLocalWorkspace();
        return;
    }
    if (!window.supabase?.createClient) {
        showAuthGate('Não foi possível carregar o cliente Supabase. Verifique a conexão com a internet e recarregue a página.');
        return;
    }

    showAuthGate('Conectando ao banco compartilhado…');
    supabaseClient = window.supabase.createClient(url, anonKey);
    supabaseClient.auth.onAuthStateChange((event) => {
        if (event === 'SIGNED_OUT') {
            sharedReady = false;
            if (syncTimer) window.clearInterval(syncTimer);
            currentRole = 'admin';
            requesterStoreId = '';
            requestCatalog = [];
            stockroomRequests = [];
            stockroomCounts = [];
            state = createDemoState();
            localStorage.removeItem(STORAGE_KEY);
            showAuthGate('Você saiu do estoque compartilhado.');
        }
    });

    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    if (!data.session) {
        showAuthGate('');
        return;
    }
    await openSharedWorkspace(data.session);
}

async function signIn(form) {
    const button = form.querySelector('button[type="submit"]');
    const message = document.getElementById('auth-message');
    const values = new FormData(form);
    button.disabled = true;
    button.textContent = 'Conectando…';
    message.textContent = '';
    try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: String(values.get('email') || '').trim(),
            password: String(values.get('password') || '')
        });
        if (error) throw error;
        await openSharedWorkspace(data.session);
    } catch (error) {
        console.error('Falha ao entrar no estoque compartilhado:', error);
        message.textContent = `Não foi possível entrar: ${error.message}`;
    } finally {
        button.disabled = false;
        button.textContent = 'Entrar';
    }
}

async function signOut() {
    if (!supabaseClient) return;
    const { error } = await supabaseClient.auth.signOut();
    if (error) showToast(`Não foi possível sair: ${error.message}`, 'error');
}

function recordMovement({ type, productId, quantity, from, to, note, transferId }) {
    state.movements.unshift({
        id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
        type,
        productId,
        quantity,
        from,
        to,
        note,
        transferId: transferId || null
    });
}

function showToast(message, type = 'success') {
    const root = document.getElementById('toast-root');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    root.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3400);
}

function setView(view) {
    if (!VIEW_LABELS[view]) return;
    if (currentRole === 'requester' && view !== 'requests') return;
    currentView = view;
    searchTerm = '';
    document.getElementById('global-search').value = '';
    render();
}

// Atualiza navegação, breadcrumb, contador e conteúdo da tela ativa.
function render() {
    document.querySelectorAll('[data-view]').forEach((link) => {
        link.classList.toggle('active', link.dataset.view === currentView ||
            (currentView === 'store-detail' && link.dataset.view === 'stores'));
    });
    document.getElementById('breadcrumb-current').textContent = currentView === 'store-detail'
        ? (storeById(selectedStoreId)?.name || 'Estoque da loja')
        : VIEW_LABELS[currentView];
    document.getElementById('pending-count').textContent = currentRole === 'admin'
        ? state.transfers.filter((transfer) => ['draft', 'separating', 'shipped'].includes(transfer.status)).length
        : '';
    const requestCount = document.getElementById('request-count');
    if (requestCount) {
        const pendingCount = stockroomRequests.filter((request) => request.status === 'pending').length;
        requestCount.textContent = pendingCount;
        requestCount.hidden = pendingCount === 0;
    }
    renderView();
}

function renderView() {
    const view = document.getElementById('view');
    if (currentRole === 'requester') {
        view.innerHTML = renderRequests();
        return;
    }
    const renderers = {
        dashboard: renderDashboard,
        inventory: renderInventory,
        stores: renderStores,
        'store-detail': renderStoreDetail,
        transfers: renderTransfers,
        requests: renderRequests,
        counts: renderCounts,
        movements: renderMovements,
        reports: renderReports
    };
    view.innerHTML = renderers[currentView]();
}

// As funções render* abaixo montam cada tela a partir do estado atual.
function pageHeading(eyebrow, title, description, action = '') {
    return `<div class="page-heading"><div><div class="eyebrow">${escapeHTML(eyebrow)}</div><h1>${escapeHTML(title)}</h1><p>${escapeHTML(description)}</p></div>${action}</div>`;
}

function renderDashboard() {
    const inventoryValue = totalStockValue();
    const missingCostCount = productsMissingCost();
    const valuedProductCount = state.products.filter((product) => (
        productUnitCost(product) !== null && productTotal(product) > 0
    )).length;
    const totalCentral = sumLocationStock('central');
    const totalStores = state.stores.reduce((sum, store) => sum + sumLocationStock(store.id), 0);
    const lowProducts = state.products.flatMap((product) => [
        { product, location: 'central' },
        ...state.stores.map((store) => ({ product, location: store.id }))
    ]).filter(({ product, location }) => isLowStock(product, location));
    const pending = state.transfers.filter((transfer) => ['draft', 'separating', 'shipped'].includes(transfer.status));
    const recent = state.movements.slice(0, 5);
    const attention = lowProducts.slice(0, 5);
    const maxBar = Math.max(1, ...state.products.map((product) => Number(product.stock.central || 0)));
    const todayLabel = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })
        .format(new Date()).toLocaleUpperCase('pt-BR');
    return `
        ${pageHeading(todayLabel, 'Bom dia, equipe 👋', 'Acompanhe o estoque central e a distribuição das suas lojas.', '<button class="button button-primary" data-action="open-transfer"><span>＋</span> Nova transferência</button>')}
        <div class="summary-grid">
            <article class="summary-card"><div class="summary-top"><span>${missingCostCount ? 'Valor parcial em estoque' : 'Valor total em estoque'}</span><span class="summary-icon icon-blue">R$</span></div><strong class="summary-card-currency">${valuedProductCount ? formatCurrency(inventoryValue) : '—'}</strong><small>${missingCostCount ? `${missingCostCount} produtos com saldo sem custo` : 'Custo unitário atual × saldo'}</small></article>
            <article class="summary-card"><div class="summary-top"><span>Alertas de estoque baixo</span><span class="summary-icon icon-amber">⌁</span></div><strong>${formatNumber(lowProducts.length)} <span class="metric-unit">alertas</span></strong><small>${lowProducts.length ? '<span class="warning-dot">●</span> Produtos no mínimo ou abaixo' : 'Tudo dentro do nível mínimo'}</small></article>
            <article class="summary-card"><div class="summary-top"><span>Transferências pendentes</span><span class="summary-icon icon-green">⇄</span></div><strong>${formatNumber(pending.length)}</strong><small>Rascunhos, separação e envio</small></article>
        </div>

        <div class="dashboard-grid">
            <section class="panel stock-panel">
                <div class="panel-heading"><div><h2>Estoque central</h2><p>Visão rápida dos produtos disponíveis</p></div><button class="text-link" data-view="inventory">Ver estoque <span>→</span></button></div>
                <div class="stock-bars">
                    ${state.products.slice(0, 7).map((product) => {
                        const quantity = Number(product.stock.central || 0);
                        const percent = Math.max(3, Math.round(quantity / maxBar * 100));
                        const low = isLowStock(product, 'central');
                        return `<div class="stock-bar-row"><span class="stock-product-name">${escapeHTML(product.name)}</span><div class="bar-track"><span class="${low ? 'bar-fill bar-low' : 'bar-fill'}" style="width:${percent}%"></span></div><strong>${formatNumber(quantity)}</strong></div>`;
                    }).join('')}
                </div>
                <div class="chart-footnote"><span><i class="legend-dot"></i> Saldo atual · unidades</span><span>Produtos em ordem alfabética</span></div>
            </section>
            <section class="panel attention-panel">
                <div class="panel-heading"><div><h2>Precisa de atenção</h2><p>Produtos no nível mínimo ou abaixo</p></div><span class="count-badge">${lowProducts.length}</span></div>
                ${attention.length ? `<div class="attention-list">${attention.map(({ product, location }) => `
                    <div class="attention-item"><span class="product-mini-icon">▤</span><div class="attention-name"><strong>${escapeHTML(product.name)}</strong><small>${escapeHTML(locationName(location))} · mínimo ${formatNumber(product.minStock)}</small></div><span class="stock-warning">${formatNumber(product.stock[location])} ${escapeHTML(product.unit)}s</span></div>
                `).join('')}</div>` : '<div class="empty-state compact"><span>✓</span><strong>Nenhum alerta de estoque</strong><p>Todos os produtos estão acima do mínimo.</p></div>'}
                <button class="button button-soft button-full" data-view="inventory">Conferir estoque</button>
            </section>
        </div>

        <div class="dashboard-grid lower-grid">
            <section class="panel">
                <div class="panel-heading"><div><h2>Transferências em andamento</h2><p>Pedidos que ainda precisam de ação</p></div><button class="text-link" data-view="transfers">Ver todas <span>→</span></button></div>
                ${pending.length ? `<div class="transfer-preview-list">${pending.slice(0, 4).map((transfer) => transferPreview(transfer)).join('')}</div>` : '<div class="empty-state compact"><span>✓</span><strong>Nenhuma transferência pendente</strong><p>Quando houver pedidos, eles aparecem aqui.</p></div>'}
            </section>
            <section class="panel">
                <div class="panel-heading"><div><h2>Atividade recente</h2><p>Últimas movimentações registradas</p></div><button class="text-link" data-view="movements">Histórico <span>→</span></button></div>
                ${recent.length ? `<div class="activity-list">${recent.map((movement) => activityItem(movement)).join('')}</div>` : '<div class="empty-state compact"><strong>Sem movimentações ainda</strong><p>Atividades de estoque aparecerão aqui.</p></div>'}
            </section>
        </div>
        <p class="demo-caption">Saldos cadastrados para este estoque · confira os itens e quantidades com a equipe.</p>`;
}

function transferPreview(transfer) {
    const product = productById(transfer.productId);
    const store = storeById(transfer.storeId);
    return `<div class="transfer-preview"><span class="transfer-icon">⇄</span><div class="transfer-preview-name"><strong>${escapeHTML(product?.name || 'Produto removido')}</strong><small>${escapeHTML(store?.name || 'Loja')} · ${formatNumber(transfer.quantity)} un.</small></div><span class="status-badge status-${transfer.status}">${STATUS_LABELS[transfer.status]}</span><button class="icon-button" aria-label="Abrir transferências" data-view="transfers">→</button></div>`;
}

function activityItem(movement) {
    const product = productById(movement.productId);
    const icon = movement.type === 'contagem' ? '▦' : movement.type === 'ajuste' ? '±' : movement.type === 'separacao' ? '⇄' : '↙';
    const title = movement.type === 'contagem' ? 'Contagem semanal' : movement.type === 'ajuste' ? 'Ajuste de estoque' : movement.type === 'separacao' ? 'Transferência atualizada' : 'Recebimento confirmado';
    const qty = movement.quantity > 0 ? `+${formatNumber(movement.quantity)}` : formatNumber(movement.quantity);
    return `<div class="activity-item"><span class="activity-icon activity-${escapeHTML(movement.type)}">${icon}</span><div class="activity-copy"><strong>${title}</strong><small>${escapeHTML(product?.name || 'Produto')} · ${escapeHTML(movement.note || '')}</small></div><div class="activity-meta"><b>${qty}</b><small>${formatDate(movement.createdAt, true)}</small></div></div>`;
}

function stockLocationOptions(selected) {
    return `<option value="central" ${selected === 'central' ? 'selected' : ''}>Estoque central</option>${state.stores.map((store) => `<option value="${escapeHTML(store.id)}" ${selected === store.id ? 'selected' : ''}>${escapeHTML(store.name)}</option>`).join('')}`;
}

function stockRows(location) {
    const products = state.products.filter((product) => matchesSearch(product.name, product.category, product.id));
    if (!products.length) return '<tr><td class="table-empty" colspan="7">Nenhum produto encontrado.</td></tr>';
    return products.map((product) => {
        const quantity = Number(product.stock[location] || 0);
        const low = isLowStock(product, location);
        return `<tr>
            <td><div class="table-product"><span class="product-mini-icon">▤</span><span><strong>${escapeHTML(product.name)}</strong><small>${escapeHTML(product.category)} · ${escapeHTML(product.id.toUpperCase())}</small></span></div></td>
            <td>${escapeHTML(product.unit)}</td>
            <td><strong class="${low ? 'quantity-low' : ''}">${formatNumber(quantity)}</strong> <span class="muted">${escapeHTML(product.unit)}${quantity === 1 ? '' : 's'}</span></td>
            <td>${formatNumber(product.minStock)} <span class="muted">${escapeHTML(product.unit)}s</span></td>
            <td>${productUnitCost(product) === null ? '<span class="muted">Não informado</span>' : formatCurrency(productUnitCost(product))}</td>
            <td><span class="stock-state ${low ? 'stock-state-low' : 'stock-state-ok'}"><i></i>${low ? 'Estoque baixo' : 'Em estoque'}</span></td>
            <td class="table-actions"><button class="icon-button" title="${productUnitCost(product) === null ? 'Definir custo' : 'Alterar custo'}" aria-label="${productUnitCost(product) === null ? 'Definir custo' : 'Alterar custo'} de ${escapeHTML(product.name)}" data-action="open-cost" data-product="${escapeHTML(product.id)}">R$</button><button class="icon-button" title="Ajustar estoque" aria-label="Ajustar ${escapeHTML(product.name)}" data-action="open-adjustment" data-product="${escapeHTML(product.id)}" data-location="${escapeHTML(location)}">±</button></td>
        </tr>`;
    }).join('');
}

function renderInventory() {
    const total = sumLocationStock(stockLocation);
    const low = state.products.filter((product) => isLowStock(product, stockLocation)).length;
    const locationTitle = locationName(stockLocation);
    return `
        ${pageHeading('INVENTÁRIO', 'Estoque', 'Consulte quantidades, níveis mínimos e faça ajustes de inventário.', '<button class="button button-primary" data-action="open-product"><span>＋</span> Novo produto</button>')}
        <div class="inventory-summary">
            <div class="inventory-total"><span class="summary-icon icon-blue">▤</span><div><small>Unidades nesta localização</small><strong>${formatNumber(total)}</strong></div></div>
            <div class="inventory-total"><span class="summary-icon icon-amber">⌁</span><div><small>Produtos abaixo do mínimo</small><strong>${low}</strong></div></div>
            <label class="location-picker"><span>Localização</span><select id="stock-location">${stockLocationOptions(stockLocation)}</select></label>
        </div>
        <section class="panel table-panel">
            <div class="panel-heading table-heading"><div><h2>${escapeHTML(locationTitle)}</h2><p>${state.products.length} produtos cadastrados · quantidades ilustrativas</p></div></div>
            <div class="table-wrap"><table class="data-table"><thead><tr><th>Produto</th><th>Unidade</th><th>Quantidade</th><th>Nível mínimo</th><th>Custo unitário</th><th>Situação</th><th></th></tr></thead><tbody>${stockRows(stockLocation)}</tbody></table></div>
            <div class="table-footer"><span>Exibindo ${state.products.filter((product) => matchesSearch(product.name, product.category, product.id)).length} produtos</span><span>Clique em R$ para cadastrar ou alterar o custo unitário · disponível = saldo menos transferências em separação/envio</span></div>
        </section>`;
}

function renderStores() {
    const stores = state.stores.filter((store) => matchesSearch(store.name, store.neighborhood));
    return `
        ${pageHeading('REDE DE LOJAS', 'Lojas', 'Acompanhe o saldo e as necessidades de cada ponto de venda.', '<button class="button button-primary" data-action="open-transfer"><span>＋</span> Nova transferência</button>')}
        <div class="store-grid">${stores.map((store, index) => {
            const units = sumLocationStock(store.id);
            const low = state.products.filter((product) => isLowStock(product, store.id)).length;
            const openTransfers = state.transfers.filter((transfer) => transfer.storeId === store.id && ['draft', 'separating', 'shipped'].includes(transfer.status)).length;
            return `<article class="store-card"><div class="store-card-top"><span class="store-avatar store-color-${index % 4}">⌂</span><span class="store-online"><i></i> Ativa</span></div><h2>${escapeHTML(store.name)}</h2><p>${escapeHTML(store.neighborhood)}</p><div class="store-metrics"><div><strong>${formatNumber(units)}</strong><small>unidades em estoque</small></div><div><strong>${state.products.length}</strong><small>produtos</small></div></div><div class="store-card-footer"><span class="${low ? 'store-alert' : 'store-ok'}">${low ? `${low} itens com estoque baixo` : 'Estoque dentro do mínimo'}</span><span>${openTransfers} pendentes</span></div><button class="button button-soft button-full" data-action="open-store" data-store="${escapeHTML(store.id)}">Ver estoque da loja <span>→</span></button></article>`;
        }).join('') || '<div class="empty-state"><strong>Nenhuma loja encontrada</strong></div>'}</div>
        <p class="demo-caption">As quatro lojas e seus saldos são dados fictícios para demonstração.</p>`;
}

function renderStoreDetail() {
    const store = storeById(selectedStoreId);
    if (!store) return '<div class="empty-state"><strong>Loja não encontrada.</strong></div>';
    const units = sumLocationStock(store.id);
    const low = state.products.filter((product) => isLowStock(product, store.id)).length;
    const transfers = state.transfers.filter((transfer) => transfer.storeId === store.id).length;
    return `
        <div class="back-row"><button class="text-link" data-view="stores">← Todas as lojas</button></div>
        ${pageHeading('ESTOQUE POR LOJA', store.name, `${store.neighborhood} · saldos locais e reposições.`, '<button class="button button-primary" data-action="open-transfer" data-store="'+escapeHTML(store.id)+'"><span>＋</span> Transferir para esta loja</button>')}
        <div class="summary-grid store-detail-summary">
            <article class="summary-card"><div class="summary-top"><span>Unidades em estoque</span><span class="summary-icon icon-blue">▤</span></div><strong>${formatNumber(units)}</strong><small>Saldo local demonstrativo</small></article>
            <article class="summary-card"><div class="summary-top"><span>Produtos abaixo do mínimo</span><span class="summary-icon icon-amber">⌁</span></div><strong>${low}</strong><small>Consulte para planejar reposições</small></article>
            <article class="summary-card"><div class="summary-top"><span>Transferências registradas</span><span class="summary-icon icon-green">⇄</span></div><strong>${transfers}</strong><small>Em todos os status</small></article>
        </div>
        <section class="panel table-panel"><div class="panel-heading table-heading"><div><h2>Produtos da loja</h2><p>Saldo local comparado ao nível mínimo</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Produto</th><th>Unidade</th><th>Quantidade</th><th>Nível mínimo</th><th>Custo unitário</th><th>Situação</th><th></th></tr></thead><tbody>${stockRows(store.id)}</tbody></table></div></section>`;
}

function filteredTransfers() {
    return state.transfers.filter((transfer) => {
        const product = productById(transfer.productId);
        const store = storeById(transfer.storeId);
        const statusMatches = transferStatusFilter === 'all' || transfer.status === transferStatusFilter;
        const storeMatches = transferStoreFilter === 'all' || transfer.storeId === transferStoreFilter;
        return statusMatches && storeMatches && matchesSearch(transfer.id, product?.name, store?.name, transfer.notes, STATUS_LABELS[transfer.status]);
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function transferActions(transfer) {
    const canDelete = ['draft', 'cancelled'].includes(transfer.status);
    const deleteButton = `<button class="button button-small button-outline danger-button" ${canDelete ? '' : 'disabled title="Só é possível excluir rascunhos ou transferências canceladas."'} data-action="delete-transfer" data-transfer="${escapeHTML(transfer.id)}">Excluir</button>`;
    if (transfer.status === 'draft') {
        return `<button class="button button-small button-soft" data-action="advance-transfer" data-transfer="${escapeHTML(transfer.id)}">Iniciar separação</button><button class="icon-button danger-icon" title="Cancelar" aria-label="Cancelar ${escapeHTML(transfer.id)}" data-action="cancel-transfer" data-transfer="${escapeHTML(transfer.id)}">×</button>${deleteButton}`;
    }
    if (transfer.status === 'separating') {
        return `<button class="button button-small button-primary" data-action="advance-transfer" data-transfer="${escapeHTML(transfer.id)}">Marcar como enviada</button><button class="icon-button danger-icon" title="Cancelar" aria-label="Cancelar ${escapeHTML(transfer.id)}" data-action="cancel-transfer" data-transfer="${escapeHTML(transfer.id)}">×</button>${deleteButton}`;
    }
    if (transfer.status === 'shipped') {
        return `<button class="button button-small button-primary" data-action="open-receive" data-transfer="${escapeHTML(transfer.id)}">Confirmar recebimento</button>${deleteButton}`;
    }
    return deleteButton;
}

function transferRows(transfers) {
    if (!transfers.length) return '<tr><td class="table-empty" colspan="7">Nenhuma transferência corresponde aos filtros.</td></tr>';
    return transfers.map((transfer) => {
        const product = productById(transfer.productId);
        const store = storeById(transfer.storeId);
        const discrepancy = transfer.status === 'received' && transfer.receivedQuantity !== transfer.quantity;
        return `<tr>
            <td><strong class="transfer-id">${escapeHTML(transfer.id)}</strong><small class="cell-subtitle">${formatDate(transfer.createdAt)}</small></td>
            <td><div class="table-product"><span class="product-mini-icon">▤</span><span><strong>${escapeHTML(product?.name || 'Produto removido')}</strong><small>${escapeHTML(product?.category || '')}</small></span></div></td>
            <td>${escapeHTML(store?.name || 'Loja removida')}</td>
            <td><strong>${formatNumber(transfer.quantity)}</strong> <span class="muted">${escapeHTML(product?.unit || 'un.')}${transfer.quantity === 1 ? '' : 's'}</span>${discrepancy ? `<small class="discrepancy-note">Recebido: ${formatNumber(transfer.receivedQuantity)}</small>` : ''}</td>
            <td><span class="status-badge status-${escapeHTML(transfer.status)}">${STATUS_LABELS[transfer.status]}</span>${discrepancy ? '<small class="discrepancy-note">Divergência registrada</small>' : ''}</td>
            <td>${escapeHTML(transfer.notes || '—')}</td><td class="transfer-row-actions">${transferActions(transfer)}</td>
        </tr>`;
    }).join('');
}

function renderTransfers() {
    const transfers = filteredTransfers();
    return `
        ${pageHeading('LOGÍSTICA', 'Transferências', 'Crie pedidos para as lojas e acompanhe cada etapa até a conferência.', '<button class="button button-primary" data-action="open-transfer"><span>＋</span> Nova transferência</button>')}
        <div class="transfer-status-strip"><div><strong>${state.transfers.filter((item) => item.status === 'draft').length}</strong><span>Rascunhos</span></div><div><strong>${state.transfers.filter((item) => item.status === 'separating').length}</strong><span>Em separação</span></div><div><strong>${state.transfers.filter((item) => item.status === 'shipped').length}</strong><span>Enviadas</span></div><div><strong>${state.transfers.filter((item) => item.status === 'received').length}</strong><span>Recebidas</span></div><div><strong>${state.transfers.filter((item) => item.status === 'cancelled').length}</strong><span>Canceladas</span></div></div>
        <section class="panel table-panel"><div class="panel-heading table-heading"><div><h2>Todos os pedidos</h2><p>${transfers.length} transferências encontradas</p></div><div class="filter-row"><label class="sr-only" for="transfer-status-filter">Filtrar por status</label><select id="transfer-status-filter"><option value="all" ${transferStatusFilter === 'all' ? 'selected' : ''}>Todos os status</option>${Object.entries(STATUS_LABELS).map(([key, label]) => `<option value="${key}" ${transferStatusFilter === key ? 'selected' : ''}>${label}</option>`).join('')}</select><label class="sr-only" for="transfer-store-filter">Filtrar por loja</label><select id="transfer-store-filter"><option value="all" ${transferStoreFilter === 'all' ? 'selected' : ''}>Todas as lojas</option>${state.stores.map((store) => `<option value="${escapeHTML(store.id)}" ${transferStoreFilter === store.id ? 'selected' : ''}>${escapeHTML(store.name)}</option>`).join('')}</select></div></div>
        <div class="table-wrap"><table class="data-table transfer-table"><thead><tr><th>Pedido</th><th>Produto</th><th>Destino</th><th>Quantidade</th><th>Status</th><th>Observação</th><th>Ações</th></tr></thead><tbody>${transferRows(transfers)}</tbody></table></div>
        <div class="table-footer"><span>As unidades em separação e enviadas ficam reservadas no estoque central.</span><span>Recebimentos podem registrar quantidade divergente.</span></div></section>`;
}

const REQUEST_STATUS_LABELS = {
    pending: 'Aguardando análise',
    approved: 'Aprovado · transferências criadas',
    rejected: 'Recusado'
};
const STOCK_COUNT_STATUS_LABELS = {
    pending: 'Aguardando conferência',
    applied: 'Saldo atualizado',
    rejected: 'Inválida'
};

async function refreshStockroomRequests() {
    if (!supabaseClient) return;
    const { data, error } = await supabaseClient
        .from('stockroom_requests')
        .select('id, requester_email, store_id, items, note, status, approved_items, transfer_ids, review_note, created_at, reviewed_at')
        .order('created_at', { ascending: false });
    if (error) throw error;
    stockroomRequests = Array.isArray(data) ? data : [];
}

async function refreshStockroomCounts() {
    if (!supabaseClient) return;
    const { data, error } = await supabaseClient
        .from('stockroom_counts')
        .select('id, requester_email, store_id, items, status, created_at, reviewed_at')
        .order('created_at', { ascending: false })
        .limit(100);
    if (error) throw error;
    stockroomCounts = Array.isArray(data) ? data : [];
}

function requestItemsSummary(items, catalog = state.products) {
    if (!Array.isArray(items)) return '';
    return items.map((item) => {
        const product = catalog.find((candidate) => (
            (candidate.id || candidate.product_id) === item.productId
        ));
        const name = product?.name || product?.product_name || 'Produto indisponível';
        const unit = product?.unit ? ` ${product.unit}${Number(item.quantity) === 1 ? '' : 's'}` : '';
        return `${formatNumber(Number(item.quantity))}${unit} · ${escapeHTML(name)}`;
    }).join('<br>');
}

function renderRequests() {
    if (!supabaseClient) {
        return `${pageHeading('REPOSIÇÃO', 'Solicitações', 'Pedidos de produtos para reposição.', '')}
            <section class="panel empty-state"><strong>Conecte o Supabase para usar solicitações compartilhadas.</strong></section>`;
    }
    if (currentRole === 'requester') {
        const store = storeById(requesterStoreId);
        const rows = stockroomRequests.length
            ? stockroomRequests.map((request) => `<article class="request-card">
                    <div class="request-card-heading"><strong>Pedido de ${escapeHTML(formatDate(request.created_at, true))}</strong><span class="request-status request-${escapeHTML(request.status)}">${REQUEST_STATUS_LABELS[request.status] || 'Status desconhecido'}</span></div>
                    <div class="request-items">${requestItemsSummary(request.items, requestCatalog)}</div>
                    ${request.note ? `<p class="request-note">${escapeHTML(request.note)}</p>` : ''}
                    ${request.review_note ? `<p class="request-review-note"><strong>Resposta:</strong> ${escapeHTML(request.review_note)}</p>` : ''}
                    ${request.transfer_ids?.length ? `<small class="muted">Transferências: ${request.transfer_ids.map(escapeHTML).join(', ')}</small>` : ''}
                </article>`).join('')
            : '<div class="empty-state compact"><strong>Você ainda não fez pedidos.</strong><p>Use o formulário para solicitar produtos ao administrador.</p></div>';
        return `${pageHeading('REPOSIÇÃO', `Pedidos · ${store?.name || 'Loja'}`, 'Peça produtos ao administrador, envie contagens semanais e acompanhe o andamento.', '')}
            <section class="panel request-form-panel">
                <div class="panel-heading"><div><h2>Novo pedido</h2><p>O estoque não muda até o administrador analisar e aprovar.</p></div></div>
                ${requestCatalog.length ? `<form id="stock-request-form" class="request-form">
                    <label>Produto<select name="productId" required><option value="">Selecione um produto</option>${requestCatalog.map((product) => `<option value="${escapeHTML(product.product_id)}">${escapeHTML(product.product_name)} · ${escapeHTML(product.unit)}</option>`).join('')}</select></label>
                    <div class="form-grid"><label>Quantidade solicitada<input name="quantity" type="number" min="1" max="99999" step="1" required placeholder="Ex.: 5"></label><label>Observação <span class="optional">(opcional)</span><input name="note" maxlength="500" placeholder="Ex.: reposição para a semana"></label></div>
                    <div class="modal-actions"><button class="button button-primary" type="submit">Enviar pedido</button></div>
                </form>` : '<div class="empty-state compact"><strong>O catálogo ainda não está disponível.</strong><p>Peça ao administrador para conferir se o estoque compartilhado foi inicializado.</p></div>'}
            </section>
            <details class="panel stock-count-panel">
                <summary><strong>Enviar contagem semanal</strong><small>Informe quanto restou na loja. O saldo só muda após a conferência do administrador.</small></summary>
                <form id="stock-count-form" class="stock-count-form">
                    <p class="form-hint">Conte todos os produtos e informe 0 quando não houver saldo. Para pacotes abertos, use uma fração aproximada, como 0,5.</p>
                    <div class="stock-count-inputs">${requestCatalog.map((product) => `<label class="stock-count-row"><span><strong>${escapeHTML(product.product_name)}</strong><small>${escapeHTML(product.unit)}</small></span><input name="countQuantity" data-product="${escapeHTML(product.product_id)}" type="number" min="0" max="99999.99" step="0.01" inputmode="decimal" required aria-label="Quantidade restante de ${escapeHTML(product.product_name)}"></label>`).join('')}</div>
                    <div class="modal-actions"><button class="button button-primary" type="submit" ${requestCatalog.length ? '' : 'disabled'}>Enviar contagem</button></div>
                </form>
            </details>
            <section class="request-list stock-count-history">
                <div class="panel-heading"><div><h2>Minhas contagens</h2><p>${stockroomCounts.length} enviadas</p></div><button class="button button-outline button-small" data-action="refresh-counts">Atualizar</button></div>
                ${stockroomCounts.length ? stockroomCounts.map((count) => `<article class="request-card"><div class="request-card-heading"><strong>Contagem enviada em ${escapeHTML(formatDate(count.created_at, true))}</strong><span class="request-status request-${count.status === 'applied' ? 'approved' : count.status === 'rejected' ? 'rejected' : 'pending'}">${STOCK_COUNT_STATUS_LABELS[count.status] || 'Status desconhecido'} · ${Array.isArray(count.items) ? count.items.length : 0} produtos</span></div></article>`).join('') : '<div class="empty-state compact"><strong>Nenhuma contagem enviada.</strong><p>Quando enviar a primeira, ela aparecerá aqui.</p></div>'}
            </section>
            <section class="request-list"><div class="panel-heading"><div><h2>Meus pedidos</h2><p>${stockroomRequests.length} pedidos registrados</p></div><button class="button button-outline button-small" data-action="refresh-requests">Atualizar</button></div>${rows}</section>`;
    }

    const filteredRequests = stockroomRequests.filter((request) => matchesSearch(
        request.requester_email,
        storeById(request.store_id)?.name,
        request.note,
        request.status,
        ...(Array.isArray(request.items) ? request.items.map((item) => productById(item.productId)?.name) : [])
    ));
    const pendingCount = stockroomRequests.filter((request) => request.status === 'pending').length;
    return `${pageHeading('REPOSIÇÃO', 'Solicitações', 'Analise os pedidos das lojas e aprove quantidades para criar transferências.', '<button class="button button-outline" data-action="refresh-requests">Atualizar pedidos</button>')}
        <div class="request-summary"><strong>${pendingCount}</strong><span>aguardando análise</span><small>A aprovação cria transferências como rascunhos; o saldo só é reservado ao iniciar a separação.</small></div>
        <section class="request-list">${filteredRequests.length ? filteredRequests.map((request) => `<article class="request-card">
                <div class="request-card-heading"><div><strong>${escapeHTML(storeById(request.store_id)?.name || 'Loja')}</strong><small>${escapeHTML(request.requester_email)} · ${escapeHTML(formatDate(request.created_at, true))}</small></div><span class="request-status request-${escapeHTML(request.status)}">${REQUEST_STATUS_LABELS[request.status] || 'Status desconhecido'}</span></div>
                <div class="request-items">${requestItemsSummary(request.items)}</div>
                ${request.note ? `<p class="request-note">${escapeHTML(request.note)}</p>` : ''}
                ${request.review_note ? `<p class="request-review-note"><strong>Observação da análise:</strong> ${escapeHTML(request.review_note)}</p>` : ''}
                ${request.transfer_ids?.length ? `<small class="muted">Transferências criadas: ${request.transfer_ids.map(escapeHTML).join(', ')}</small>` : ''}
                ${request.status === 'pending' ? `<div class="request-actions"><button class="button button-primary button-small" data-action="review-request" data-request="${escapeHTML(request.id)}">Analisar pedido</button></div>` : ''}
            </article>`).join('') : '<div class="empty-state compact"><strong>Nenhum pedido encontrado.</strong><p>Quando uma loja enviar uma solicitação, ela aparecerá aqui.</p></div>'}</section>`;
}

function openRequestReviewModal(requestId) {
    const request = stockroomRequests.find((item) => item.id === requestId && item.status === 'pending');
    if (!request) return;
    const store = storeById(request.store_id);
    const requestedItems = Array.isArray(request.items) ? request.items : [];
    openModal('Analisar pedido', `<form id="request-review-form" class="modal-form">
        <p class="modal-intro"><strong>${escapeHTML(store?.name || 'Loja')}</strong> · pedido de ${escapeHTML(request.requester_email)}. Reduza a quantidade para ajustar ou use zero para não aprovar aquele produto.</p>
        <input type="hidden" name="requestId" value="${escapeHTML(request.id)}">
        <div class="request-review-items">${requestedItems.map((item, index) => {
            const product = productById(item.productId);
            return `<label>${escapeHTML(product?.name || 'Produto indisponível')} · pediu ${formatNumber(Number(item.quantity))}
                <input name="approvedQuantity" data-product="${escapeHTML(item.productId)}" type="number" min="0" max="${Number(item.quantity)}" step="1" value="${Number(item.quantity)}" aria-label="Quantidade aprovada para ${escapeHTML(product?.name || 'produto')}"></label>`;
        }).join('')}</div>
        ${request.note ? `<div class="form-hint">Observação da loja: ${escapeHTML(request.note)}</div>` : ''}
        <label>Observação da análise <span class="optional">(opcional)</span><input name="reviewNote" maxlength="500" placeholder="Ex.: quantidade ajustada conforme o saldo"></label>
        <div class="modal-actions request-review-actions"><button type="submit" name="decision" value="rejected" class="button button-outline danger-button">Recusar pedido</button><button type="submit" name="decision" value="approved" class="button button-primary">Aprovar e criar transferência</button></div>
    </form>`);
}

function previousCountFor(report) {
    if (report.status !== 'applied') return null;
    const reportTime = new Date(report.created_at).getTime();
    return stockroomCounts
        .filter((candidate) => (
            candidate.store_id === report.store_id
            && candidate.status === 'applied'
            && new Date(candidate.created_at).getTime() < reportTime
        ))
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0] || null;
}

function countConsumptionDetails(report, previous, item) {
    if (!previous || report.status !== 'applied') return null;
    const previousItem = previous.items.find((candidate) => candidate.productId === item.productId);
    if (!previousItem) return null;
    const start = new Date(previous.created_at).getTime();
    const end = new Date(report.created_at).getTime();
    const store = locationName(report.store_id);
    let received = 0;
    let adjustments = 0;
    state.movements.forEach((movement) => {
        const timestamp = new Date(movement.createdAt).getTime();
        if (movement.productId !== item.productId || timestamp <= start || timestamp > end) return;
        const quantity = Number(movement.quantity) || 0;
        if (movement.type === 'recebimento' && movement.to === store) received += quantity;
        if (movement.type === 'ajuste') {
            if (movement.to === store && movement.from !== store) adjustments += quantity;
            else if (movement.from === store && movement.to !== store) adjustments += quantity;
        }
    });
    const consumption = Number(previousItem.quantity) + received + adjustments - Number(item.quantity);
    return { received, adjustments, consumption };
}

function renderCounts() {
    if (!supabaseClient) {
        return `${pageHeading('ESTOQUE POR LOJA', 'Contagens semanais', 'Compare as contagens para estimar o consumo dos funcionários.', '')}
            <section class="panel empty-state"><strong>As contagens compartilhadas precisam do Supabase.</strong></section>`;
    }
    if (currentRole !== 'admin') {
        return `${pageHeading('ESTOQUE POR LOJA', 'Contagens semanais', '', '')}
            <section class="panel empty-state"><strong>Esta área é exclusiva para administradores.</strong></section>`;
    }
    const reports = stockroomCounts.filter((report) => matchesSearch(
        storeById(report.store_id)?.name,
        report.requester_email,
        ...(Array.isArray(report.items) ? report.items.map((item) => productById(item.productId)?.name) : [])
    ));
    return `${pageHeading('ESTOQUE POR LOJA', 'Contagens semanais', 'Veja o saldo contado e estime o consumo entre contagens.', '<button class="button button-outline" data-action="refresh-counts">Atualizar contagens</button>')}
        <section class="report-note stock-count-explainer"><span>i</span><p><strong>Como o consumo é estimado</strong> Contagem anterior + recebimentos + ajustes registrados − contagem atual. Perdas ou diferenças que não foram registradas separadamente entram no consumo estimado.</p></section>
        <section class="stock-count-reports">${reports.length ? reports.map((report) => {
            const previous = previousCountFor(report);
            const store = storeById(report.store_id);
            const items = Array.isArray(report.items) ? report.items : [];
            const hasNewerCount = stockroomCounts.some((candidate) => (
                candidate.store_id === report.store_id
                && candidate.status !== 'rejected'
                && new Date(candidate.created_at).getTime() > new Date(report.created_at).getTime()
            ));
            const rows = items.map((item) => {
                const product = productById(item.productId);
                const details = countConsumptionDetails(report, previous, item);
                const consumption = details && Number(details.consumption.toFixed(2));
                const consumptionText = details
                    ? consumption < 0
                        ? `0 · saldo aumentou ${formatNumber(Math.abs(consumption))}`
                        : formatNumber(consumption)
                    : report.status === 'pending'
                        ? 'Aguardando conferência'
                        : report.status === 'rejected'
                            ? 'Não considerada'
                            : 'Sem contagem anterior';
                const receivedText = details
                    ? `${details.received > 0 ? '+' : ''}${formatNumber(details.received)}`
                    : '—';
                const adjustmentText = details
                    ? `${details.adjustments > 0 ? '+' : ''}${formatNumber(details.adjustments)}`
                    : '—';
                return `<tr><td><strong>${escapeHTML(product?.name || 'Produto removido')}</strong></td><td>${formatNumber(Number(item.quantity))} ${escapeHTML(product?.unit || 'un.')}</td><td>${receivedText}</td><td>${adjustmentText}</td><td><strong>${consumptionText}</strong></td></tr>`;
            }).join('');
            const statusClass = report.status === 'applied' ? 'request-approved' : report.status === 'rejected' ? 'request-rejected' : 'request-pending';
            const actions = report.status === 'pending'
                ? `<div class="request-actions stock-count-actions"><button class="button button-primary button-small" data-action="review-stock-count" data-decision="applied" data-count="${escapeHTML(report.id)}" ${hasNewerCount ? 'disabled title="Revise primeiro a contagem mais recente desta loja."' : ''}>Confirmar e atualizar saldo</button><button class="button button-outline button-small danger-button" data-action="review-stock-count" data-decision="rejected" data-count="${escapeHTML(report.id)}">Marcar inválida</button></div>`
                : '';
            const periodNote = report.status === 'pending'
                ? '<p class="stock-count-period">Aguardando revisão do administrador; o saldo da loja ainda não foi alterado.</p>'
                : report.status === 'rejected'
                    ? '<p class="stock-count-period">Esta contagem foi marcada como inválida e não será usada no cálculo.</p>'
                    : previous
                        ? `<p class="stock-count-period">Consumo desde a contagem de ${escapeHTML(formatDate(previous.created_at, true))}</p>`
                        : '<p class="stock-count-period">Primeira contagem válida desta loja; o consumo estimado aparecerá após a próxima contagem aprovada.</p>';
            return `<article class="panel stock-count-report"><div class="panel-heading table-heading"><div><h2>${escapeHTML(store?.name || 'Loja')}</h2><p>Enviada por ${escapeHTML(report.requester_email)} · ${escapeHTML(formatDate(report.created_at, true))}</p></div><span class="request-status ${statusClass}">${STOCK_COUNT_STATUS_LABELS[report.status] || 'Status desconhecido'} · ${items.length} produtos</span></div>${periodNote}<div class="table-wrap"><table class="data-table stock-count-table"><thead><tr><th>Produto</th><th>Contado</th><th>Recebido</th><th>Ajuste</th><th>Consumo estimado</th></tr></thead><tbody>${rows}</tbody></table></div>${actions}</article>`;
        }).join('') : '<div class="empty-state compact"><strong>Nenhuma contagem encontrada.</strong><p>As contagens enviadas pelas lojas aparecerão aqui.</p></div>'}</section>`;
}

function renderMovements() {
    const movements = state.movements.filter((movement) => {
        const product = productById(movement.productId);
        return (movementTypeFilter === 'all' || movement.type === movementTypeFilter) &&
            matchesSearch(product?.name, movement.note, movement.from, movement.to, movement.transferId);
    });
    const movementLabel = { recebimento: 'Recebimento', ajuste: 'Ajuste', separacao: 'Transferência', contagem: 'Contagem semanal' };
    return `
        ${pageHeading('RASTREABILIDADE', 'Movimentações', 'Histórico de entradas, ajustes, contagens e transferências de estoque.')}
        <section class="panel table-panel"><div class="panel-heading table-heading"><div><h2>Histórico de estoque</h2><p>${movements.length} registros · mais recentes primeiro</p></div><div class="filter-row"><label class="sr-only" for="movement-filter">Filtrar movimentações</label><select id="movement-filter"><option value="all" ${movementTypeFilter === 'all' ? 'selected' : ''}>Todos os tipos</option><option value="recebimento" ${movementTypeFilter === 'recebimento' ? 'selected' : ''}>Recebimentos</option><option value="ajuste" ${movementTypeFilter === 'ajuste' ? 'selected' : ''}>Ajustes</option><option value="separacao" ${movementTypeFilter === 'separacao' ? 'selected' : ''}>Transferências</option><option value="contagem" ${movementTypeFilter === 'contagem' ? 'selected' : ''}>Contagens semanais</option></select></div></div>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>Data e hora</th><th>Tipo</th><th>Produto</th><th>Quantidade</th><th>Origem</th><th>Destino</th><th>Detalhes</th><th>Ações</th></tr></thead><tbody>${movements.length ? movements.map((movement) => {
            const product = productById(movement.productId);
            const quantity = Number(movement.quantity);
            return `<tr><td>${formatDate(movement.createdAt, true)}</td><td><span class="movement-type movement-${escapeHTML(movement.type)}">${movementLabel[movement.type] || escapeHTML(movement.type)}</span></td><td><strong>${escapeHTML(product?.name || 'Produto removido')}</strong></td><td><strong class="${quantity < 0 ? 'quantity-low' : ''}">${quantity > 0 ? '+' : ''}${formatNumber(quantity)}</strong> <span class="muted">${escapeHTML(product?.unit || 'un.')}</span></td><td>${escapeHTML(movement.from || '—')}</td><td>${escapeHTML(movement.to || '—')}</td><td>${escapeHTML(movement.note || '—')}${movement.transferId ? `<small class="cell-subtitle">${escapeHTML(movement.transferId)}</small>` : ''}</td><td><button class="button button-small button-outline danger-button" data-action="delete-movement" data-movement="${escapeHTML(movement.id)}">Excluir</button></td></tr>`;
        }).join('') : '<tr><td colspan="8" class="table-empty">Nenhuma movimentação encontrada.</td></tr>'}</tbody></table></div></section>`;
}

function stockValueCell(product, location) {
    const quantity = Number(product.stock[location] || 0);
    const value = productLocationValue(product, location);
    const low = isLowStock(product, location);
    return `<td><strong class="${low ? 'quantity-low' : ''}">${formatNumber(quantity)}</strong><small class="cell-subtitle">${value === null ? 'Custo pendente' : formatCurrency(value)}</small></td>`;
}

function renderReports() {
    const locations = [{ id: 'central', name: 'Estoque central' }, ...state.stores.map((store) => ({ id: store.id, name: store.name }))];
    const filtered = state.products.filter((product) => matchesSearch(product.name, product.category, product.id));
    const missingCostCount = productsMissingCost();
    const valuedProductCount = state.products.filter((product) => (
        productUnitCost(product) !== null && productTotal(product) > 0
    )).length;
    return `
        ${pageHeading('ANÁLISE', 'Relatórios', 'Resumo do saldo por localização para apoiar compras e reposições.', '<div class="report-actions"><button class="button button-outline" data-action="export-stock">↓ Exportar saldo atual</button><button class="button button-primary" data-action="open-movement-export">↓ Movimentações por período</button></div>')}
        <div class="report-highlight"><span class="summary-icon icon-blue">R$</span><div><small>${missingCostCount ? 'Valor parcial do estoque' : 'Valor total do estoque'}</small><strong>${valuedProductCount ? formatCurrency(totalStockValue()) : '—'}</strong></div><p>${missingCostCount ? `${missingCostCount} produtos com saldo sem custo cadastrado` : 'Custo unitário atual × saldo total'}</p></div>
        <section class="panel table-panel"><div class="panel-heading table-heading"><div><h2>Posição de estoque e valor por produto</h2><p>Saldo e valor calculado por localização</p></div></div><div class="table-wrap"><table class="data-table report-table"><thead><tr><th>Produto</th><th>Custo unitário</th>${locations.map((location) => `<th>${escapeHTML(location.name)}</th>`).join('')}<th>Total</th></tr></thead><tbody>${filtered.length ? filtered.map((product) => {
            const unitCost = productUnitCost(product);
            const totalValue = unitCost === null ? null : productTotal(product) * unitCost;
            return `<tr><td><div class="table-product"><span class="product-mini-icon">▤</span><span><strong>${escapeHTML(product.name)}</strong><small>Nível mínimo: ${formatNumber(product.minStock)} ${escapeHTML(product.unit)}s</small></span></div></td><td>${unitCost === null ? '<span class="muted">Não informado</span>' : formatCurrency(unitCost)}</td>${locations.map((location) => stockValueCell(product, location.id)).join('')}<td><strong>${formatNumber(productTotal(product))}</strong><small class="cell-subtitle">${totalValue === null ? 'Custo pendente' : formatCurrency(totalValue)}</small></td></tr>`;
        }).join('') : '<tr><td colspan="8" class="table-empty">Nenhum produto encontrado.</td></tr>'}</tbody></table></div><div class="table-footer"><span>Estoque mínimo é configurado por produto e usado como referência em todas as localizações.</span><span>Valor calculado pelo custo unitário atual; exporte o CSV para análise.</span></div></section>
        <section class="report-note"><span>i</span><p><strong>Sobre este relatório</strong> O valor do estoque é quantidade × custo unitário atual. Produtos com saldo e sem custo informado não entram no total.</p></section>`;
}

function openModal(title, content, wide = false) {
    document.getElementById('modal-root').innerHTML = `<div class="modal-backdrop" data-action="backdrop-close"><section class="modal ${wide ? 'modal-wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-header"><div><div class="eyebrow">ESTOQUE & DISTRIBUIÇÃO</div><h2 id="modal-title">${escapeHTML(title)}</h2></div><button class="icon-button modal-close" data-action="close-modal" aria-label="Fechar">×</button></div>${content}</section></div>`;
    const firstInput = document.querySelector('#modal-root input, #modal-root select');
    if (firstInput) firstInput.focus();
}

function closeModal() {
    document.getElementById('modal-root').innerHTML = '';
}

// Pede um intervalo de datas antes de gerar o CSV do histórico.
function openMovementExportModal() {
    openModal('Exportar movimentações', `
        <form id="movement-export-form" class="modal-form">
            <p class="modal-intro">Escolha as datas inicial e final. O período inclui todos os registros desses dias.</p>
            <div class="form-grid">
                <label>Data inicial<input name="startDate" type="date" required></label>
                <label>Data final<input name="endDate" type="date" required></label>
            </div>
            <div class="modal-actions"><button type="button" class="button button-outline" data-action="close-modal">Cancelar</button><button class="button button-primary" type="submit">Exportar CSV</button></div>
        </form>`);
}

function openTransferModal(preselectedStore = '') {
    const productOptions = state.products.map((product) => {
        const available = availableQuantity(product.id);
        return `<option value="${escapeHTML(product.id)}" ${available < 1 ? 'disabled' : ''}>${escapeHTML(product.name)} — ${formatNumber(available)} disponíveis</option>`;
    }).join('');
    const storeOptions = state.stores.map((store) => `<option value="${escapeHTML(store.id)}" ${preselectedStore === store.id ? 'selected' : ''}>${escapeHTML(store.name)}</option>`).join('');
    openModal('Nova transferência', `
        <form id="transfer-form" class="modal-form">
            <p class="modal-intro">Escolha o produto e o destino. O pedido começa como rascunho; as unidades são reservadas ao iniciar a separação.</p>
            <label>Loja de destino<select name="storeId" required>${storeOptions}</select></label>
            <label>Produto<select name="productId" required>${productOptions}</select></label>
            <div class="form-grid"><label>Quantidade<input name="quantity" type="number" min="1" step="1" required placeholder="Ex.: 12"></label><label>Observação <span class="optional">(opcional)</span><input name="notes" maxlength="120" placeholder="Ex.: reposição semanal"></label></div>
            <div class="form-hint">O saldo disponível considera as transferências em separação e já enviadas.</div>
            <div class="modal-actions"><button type="button" class="button button-outline" data-action="close-modal">Cancelar</button><button class="button button-primary" type="submit">Criar rascunho</button></div>
        </form>`);
}

function openProductModal() {
    openModal('Cadastrar produto', `
        <form id="product-form" class="modal-form">
            <p class="modal-intro">Cadastre um produto e informe o saldo inicial no estoque central.</p>
            <label>Nome do produto<input name="name" required maxlength="80" placeholder="Ex.: Café torrado 500 g"></label>
            <div class="form-grid"><label>Categoria<input name="category" required maxlength="40" placeholder="Ex.: Mercearia"></label><label>Unidade<input name="unit" required maxlength="20" placeholder="Ex.: pacote"></label></div>
            <div class="form-grid"><label>Estoque mínimo<input name="minStock" type="number" min="0" step="1" value="5" required></label><label>Saldo inicial no central<input name="quantity" type="number" min="0" step="1" value="0" required></label></div>
            <label>Custo de compra por unidade cadastrada (R$)<input name="unitCost" type="number" min="0" step="0.01" inputmode="decimal" placeholder="Ex.: 12,50"></label>
            <div class="form-hint">Informe o custo por pacote, caixa, fardo ou unidade cadastrada. Deixe vazio se ainda não souber.</div>
            <div class="modal-actions"><button type="button" class="button button-outline" data-action="close-modal">Cancelar</button><button class="button button-primary" type="submit">Cadastrar produto</button></div>
        </form>`);
}

function openProductCostModal(productId) {
    const product = productById(productId);
    if (!product) return;
    const unitCost = productUnitCost(product);
    openModal('Custo do produto', `
        <form id="product-cost-form" class="modal-form">
            <p class="modal-intro"><strong>${escapeHTML(product.name)}</strong> · custo de compra por ${escapeHTML(product.unit)}.</p>
            <input type="hidden" name="productId" value="${escapeHTML(product.id)}">
            <label>Custo unitário (R$)<input name="unitCost" type="number" min="0" step="0.01" inputmode="decimal" value="${unitCost === null ? '' : unitCost}" placeholder="Ex.: 12,50"></label>
            <div class="form-hint">Esse custo será aplicado ao saldo atual no central e nas lojas. Deixe vazio para remover o custo cadastrado.</div>
            <div class="modal-actions"><button type="button" class="button button-outline" data-action="close-modal">Cancelar</button><button class="button button-primary" type="submit">Salvar custo</button></div>
        </form>`);
}

function openAdjustmentModal(productId, location) {
    const product = productById(productId);
    if (!product) return;
    const currentQuantity = Number(product.stock[location] || 0);
    openModal('Ajuste de estoque', `
        <form id="adjust-form" class="modal-form">
            <div class="adjust-product"><span class="product-mini-icon">▤</span><div><strong>${escapeHTML(product.name)}</strong><small>${escapeHTML(locationName(location))} · saldo atual: ${formatNumber(currentQuantity)} ${escapeHTML(product.unit)}s</small></div></div>
            <input type="hidden" name="productId" value="${escapeHTML(product.id)}"><input type="hidden" name="location" value="${escapeHTML(location)}">
            <label>Tipo de ajuste<select name="direction"><option value="in">Entrada</option><option value="out">Saída</option></select></label>
            <div class="form-grid"><label>Quantidade<input name="quantity" type="number" min="1" step="1" required placeholder="Ex.: 5"></label><label>Motivo<input name="reason" required maxlength="120" placeholder="Ex.: contagem de inventário"></label></div>
            <div class="form-hint">O ajuste altera apenas o saldo desta localização e fica registrado no histórico.</div>
            <div class="modal-actions"><button type="button" class="button button-outline" data-action="close-modal">Cancelar</button><button class="button button-primary" type="submit">Salvar ajuste</button></div>
        </form>`);
}

function openReceiveModal(transfer) {
    const product = productById(transfer.productId);
    const store = storeById(transfer.storeId);
    openModal('Confirmar recebimento', `
        <form id="receive-form" class="modal-form">
            <p class="modal-intro">Confira as unidades recebidas em <strong>${escapeHTML(store?.name || 'loja')}</strong>. Se a quantidade divergir, o registro ficará sinalizado.</p>
            <div class="receive-summary"><span>Pedido ${escapeHTML(transfer.id)}</span><strong>${escapeHTML(product?.name || 'Produto')}</strong><small>Quantidade enviada: ${formatNumber(transfer.quantity)} ${escapeHTML(product?.unit || 'un.')}${transfer.quantity === 1 ? '' : 's'}</small></div>
            <input type="hidden" name="transferId" value="${escapeHTML(transfer.id)}">
            <label>Quantidade recebida<input name="receivedQuantity" type="number" min="0" step="1" max="${Math.max(0, Number(product?.stock.central || 0))}" value="${transfer.quantity}" required></label>
            <label>Observação da conferência <span class="optional">(opcional)</span><input name="notes" maxlength="120" placeholder="Ex.: 1 unidade avariada"></label>
            <div class="modal-actions"><button type="button" class="button button-outline" data-action="close-modal">Voltar</button><button class="button button-primary" type="submit">Confirmar recebimento</button></div>
        </form>`);
}

async function onTransferSubmit(form) {
    const data = new FormData(form);
    const product = productById(data.get('productId'));
    const quantity = Number(data.get('quantity'));
    if (!storeById(data.get('storeId')) || !product || !Number.isInteger(quantity) || quantity < 1) {
        showToast('Confira os dados da transferência.', 'error');
        return;
    }
    if (quantity > availableQuantity(product.id)) {
        showToast(`Saldo insuficiente. Disponível: ${availableQuantity(product.id)} ${product.unit}(s).`, 'error');
        return;
    }
    const transfer = {
        id: `TR-${state.nextTransferNumber++}`,
        productId: product.id,
        storeId: data.get('storeId'),
        quantity,
        status: 'draft',
        createdAt: new Date().toISOString(),
        notes: String(data.get('notes') || '').trim(),
        receivedQuantity: null
    };
    state.transfers.unshift(transfer);
    if (!await persist()) return;
    closeModal();
    render();
    showToast(`${transfer.id} criada como rascunho.`);
}

async function onStockRequestSubmit(form) {
    if (currentRole !== 'requester' || !supabaseClient) {
        showToast('Esta conta não pode enviar solicitações.', 'error');
        return;
    }
    const data = new FormData(form);
    const productId = String(data.get('productId') || '');
    const quantity = Number(data.get('quantity'));
    const note = String(data.get('note') || '').trim();
    if (!requestCatalog.some((product) => product.product_id === productId)
        || !Number.isInteger(quantity) || quantity < 1 || quantity > 99999 || note.length > 500) {
        showToast('Confira o produto, a quantidade e a observação.', 'error');
        return;
    }
    try {
        const { error } = await supabaseClient.rpc('create_stockroom_request', {
            p_items: [{ productId, quantity }],
            p_note: note
        });
        if (error) throw error;
    } catch (error) {
        console.error('Falha ao enviar pedido de reposição:', error);
        showToast(`Não foi possível enviar o pedido: ${error.message}`, 'error');
        return;
    }
    try {
        await refreshStockroomRequests();
    } catch (error) {
        console.error('Pedido enviado, mas não foi possível atualizar a lista:', error);
        showToast('Pedido enviado, mas não foi possível atualizar a lista. Recarregue a página.', 'error');
        return;
    }
    render();
    showToast('Pedido enviado ao administrador.');
}

async function onStockCountSubmit(form) {
    if (currentRole !== 'requester' || !supabaseClient) {
        showToast('Esta conta não pode enviar contagens.', 'error');
        return;
    }
    const inputs = [...form.querySelectorAll('[name="countQuantity"]')];
    const items = inputs.map((input) => ({
        productId: input.dataset.product,
        quantity: Number(input.value)
    }));
    if (!requestCatalog.length || items.length !== requestCatalog.length
        || items.some((item) => !requestCatalog.some((product) => product.product_id === item.productId)
            || !Number.isFinite(item.quantity)
            || item.quantity < 0
            || item.quantity > 99999.99
            || Number(item.quantity.toFixed(2)) !== item.quantity)) {
        showToast('Confira a quantidade restante de todos os produtos.', 'error');
        return;
    }
    try {
        const { error } = await supabaseClient.rpc('create_stockroom_count_report', {
            p_items: items
        });
        if (error) throw error;
    } catch (error) {
        console.error('Falha ao enviar contagem semanal:', error);
        showToast(`Não foi possível enviar a contagem: ${error.message}`, 'error');
        return;
    }
    try {
        await refreshStockroomCounts();
    } catch (error) {
        console.error('Contagem enviada, mas não foi possível atualizar o histórico:', error);
        showToast('Contagem enviada, mas não foi possível atualizar o histórico. Recarregue a página.', 'error');
        return;
    }
    render();
    showToast('Contagem enviada ao administrador.');
}

async function reviewStockroomCount(countId, decision) {
    if (currentRole !== 'admin' || !supabaseClient || !['applied', 'rejected'].includes(decision)) {
        showToast('Somente administradores podem revisar contagens.', 'error');
        return;
    }
    const report = stockroomCounts.find((count) => count.id === countId && count.status === 'pending');
    if (!report) {
        showToast('Esta contagem já foi revisada ou não está disponível.', 'error');
        return;
    }
    if (decision === 'applied' && stockroomCounts.some((count) => (
        count.store_id === report.store_id
        && count.status !== 'rejected'
        && new Date(count.created_at).getTime() > new Date(report.created_at).getTime()
    ))) {
        showToast('Revise primeiro a contagem mais recente desta loja.', 'error');
        return;
    }
    const storeName = storeById(report.store_id)?.name || 'esta loja';
    const confirmation = decision === 'applied'
        ? `Confirmar a contagem de ${storeName}? O saldo de cada produto da loja será atualizado conforme as quantidades informadas. O estoque central não será alterado.`
        : `Marcar a contagem de ${storeName} como inválida? Ela não atualizará os saldos nem será usada no cálculo de consumo.`;
    if (!window.confirm(confirmation)) return;
    if (saveBlocked) {
        showToast('A sincronização foi interrompida. Atualize a página antes de revisar contagens.', 'error');
        return;
    }

    syncInProgress = true;
    try {
        const { data, error } = await supabaseClient.rpc('review_stockroom_count_report', {
            p_count_id: countId,
            p_decision: decision
        });
        if (error) throw error;
        const result = Array.isArray(data) ? data[0] : data;
        if (!result || !result.app_state || !Number.isFinite(Number(result.inventory_revision))) {
            throw new Error('O banco não retornou o estado atualizado do estoque.');
        }
        const nextRevision = Number(result.inventory_revision);
        if (result.count_status !== decision || !Number.isInteger(nextRevision) || nextRevision < 1) {
            throw new Error('O banco retornou um resultado inesperado para a revisão.');
        }
        state = result.app_state;
        sharedRevision = nextRevision;
        lastRemoteState = copyState(state);
        let cacheError = null;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (error) {
            cacheError = error;
            console.error('Contagem revisada, mas o cache local não foi atualizado:', error);
        }
        report.status = result.count_status;
        report.reviewed_at = new Date().toISOString();
        render();
        try {
            await refreshStockroomCounts();
        } catch (refreshError) {
            console.error('Contagem revisada, mas não foi possível atualizar a lista:', refreshError);
            showToast('Contagem revisada, mas não foi possível atualizar a lista. Recarregue a página.', 'error');
            return;
        }
        render();
        if (cacheError) {
            showToast('Contagem revisada no Supabase, mas o cache deste navegador não foi atualizado. Recarregue a página.', 'error');
        } else {
            showToast(decision === 'applied'
                ? 'Contagem confirmada e saldo da loja atualizado.'
                : 'Contagem marcada como inválida.');
        }
    } catch (error) {
        console.error('Falha ao revisar contagem semanal:', error);
        showToast(`Não foi possível revisar a contagem: ${error.message}`, 'error');
    } finally {
        syncInProgress = false;
    }
}

async function onRequestReviewSubmit(form, decision) {
    if (currentRole !== 'admin' || !supabaseClient || !['approved', 'rejected'].includes(decision)) {
        showToast('Esta conta não pode analisar solicitações.', 'error');
        return;
    }
    const data = new FormData(form);
    const requestId = String(data.get('requestId') || '');
    const approvedItems = decision === 'approved'
        ? [...form.querySelectorAll('[name="approvedQuantity"]')]
            .map((input) => ({ productId: input.dataset.product, quantity: Number(input.value) }))
            .filter((item) => Number.isInteger(item.quantity) && item.quantity > 0)
        : [];
    if (decision === 'approved' && approvedItems.length === 0) {
        showToast('Informe ao menos um produto com quantidade aprovada maior que zero.', 'error');
        return;
    }
    const { error } = await supabaseClient.rpc('review_stockroom_request', {
        p_request_id: requestId,
        p_decision: decision,
        p_approved_items: approvedItems,
        p_review_note: String(data.get('reviewNote') || '').trim()
    });
    if (error) {
        console.error('Falha ao analisar pedido de reposição:', error);
        showToast(`Não foi possível analisar o pedido: ${error.message}`, 'error');
        return;
    }

    closeModal();
    try {
        if (decision === 'approved') await refreshSharedState();
        await refreshStockroomRequests();
        render();
        showToast(decision === 'approved'
            ? 'Pedido aprovado e transferências criadas como rascunhos.'
            : 'Pedido recusado e solicitante atualizado.');
    } catch (error) {
        console.error('Pedido analisado, mas a tela não pôde ser atualizada:', error);
        showToast('Pedido analisado. Atualize a tela para carregar os dados mais recentes.', 'error');
    }
}

// Valida campos do produto, impede nomes duplicados e registra o saldo inicial no estoque central.
async function onProductSubmit(form) {
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const category = String(data.get('category') || '').trim();
    const unit = String(data.get('unit') || '').trim();
    const minStock = Number(data.get('minStock'));
    const quantity = Number(data.get('quantity'));
    const unitCostInput = String(data.get('unitCost') || '').trim();
    const unitCost = unitCostInput === '' ? null : Number(unitCostInput);
    if (state.products.some((product) => product.name.toLocaleLowerCase('pt-BR') === name.toLocaleLowerCase('pt-BR'))) {
        showToast('Já existe um produto com esse nome.', 'error');
        return;
    }
    if (!name || !category || !unit || !Number.isInteger(minStock) || minStock < 0 || !Number.isInteger(quantity) || quantity < 0
        || (unitCost !== null && (!Number.isFinite(unitCost) || unitCost < 0))) {
        showToast('Confira os dados do produto.', 'error');
        return;
    }
    const id = `p-${Date.now().toString(36)}`;
    state.products.push({ id, name, category, unit, minStock, unitCost, stock: { central: quantity, ...Object.fromEntries(state.stores.map((store) => [store.id, 0])) } });
    if (quantity > 0) recordMovement({ type: 'ajuste', productId: id, quantity, from: 'Cadastro inicial', to: 'Estoque central', note: 'Saldo inicial do produto' });
    if (!await persist()) return;
    closeModal();
    render();
    showToast('Produto cadastrado no estoque central.');
}

async function onProductCostSubmit(form) {
    const data = new FormData(form);
    const product = productById(data.get('productId'));
    const unitCostInput = String(data.get('unitCost') || '').trim();
    const unitCost = unitCostInput === '' ? null : Number(unitCostInput);
    if (!product || (unitCost !== null && (!Number.isFinite(unitCost) || unitCost < 0))) {
        showToast('Informe um custo unitário válido.', 'error');
        return;
    }
    product.unitCost = unitCost;
    if (!await persist()) return;
    closeModal();
    render();
    showToast(unitCost === null ? 'Custo removido do produto.' : `Custo atualizado para ${formatCurrency(unitCost)}.`);
}

async function onAdjustmentSubmit(form) {
    const data = new FormData(form);
    const product = productById(data.get('productId'));
    const location = String(data.get('location'));
    const quantity = Number(data.get('quantity'));
    const reason = String(data.get('reason') || '').trim();
    if (!product || !['central', ...state.stores.map((store) => store.id)].includes(location) || !Number.isInteger(quantity) || quantity < 1 || !reason) {
        showToast('Confira os dados do ajuste.', 'error');
        return;
    }
    const direction = data.get('direction');
    const delta = direction === 'out' ? -quantity : quantity;
    if (Number(product.stock[location] || 0) + delta < 0) {
        showToast('A saída não pode ser maior que o saldo disponível.', 'error');
        return;
    }
    product.stock[location] = Number(product.stock[location] || 0) + delta;
    recordMovement({
        type: 'ajuste',
        productId: product.id,
        quantity: delta,
        from: direction === 'out' ? locationName(location) : 'Ajuste manual',
        to: direction === 'out' ? 'Ajuste manual' : locationName(location),
        note: reason
    });
    if (!await persist()) return;
    closeModal();
    render();
    showToast('Ajuste de estoque registrado.');
}

async function advanceTransfer(id) {
    const transfer = state.transfers.find((item) => item.id === id);
    if (!transfer) return;
    if (transfer.status === 'draft') {
        const available = availableQuantity(transfer.productId);
        if (transfer.quantity > available) {
            showToast(`Estoque insuficiente para separar. Disponível: ${available}.`, 'error');
            return;
        }
        transfer.status = 'separating';
        const product = productById(transfer.productId);
        recordMovement({ type: 'separacao', productId: transfer.productId, quantity: transfer.quantity, from: 'Estoque central', to: locationName(transfer.storeId), note: `Separação iniciada · ${transfer.id}` , transferId: transfer.id });
        if (!await persist()) return;
        render();
        showToast(`${product?.name || 'Produto'} reservado para separação.`);
        return;
    }
    if (transfer.status === 'separating') {
        transfer.status = 'shipped';
        if (!await persist()) return;
        render();
        showToast(`${transfer.id} marcada como enviada.`);
    }
}

// Só permite cancelar pedidos ainda não enviados; pedidos em separação deixam de reservar saldo.
async function cancelTransfer(id) {
    const transfer = state.transfers.find((item) => item.id === id);
    if (!transfer || !['draft', 'separating'].includes(transfer.status)) return;
    if (!window.confirm(`Cancelar a transferência ${transfer.id}?`)) return;
    transfer.status = 'cancelled';
    if (!await persist()) return;
    render();
    showToast(`${transfer.id} cancelada. O saldo reservado foi liberado.`);
}

async function deleteTransfer(id) {
    if (currentRole !== 'admin') {
        showToast('Somente administradores podem excluir transferências.', 'error');
        return;
    }
    const transferIndex = state.transfers.findIndex((item) => item.id === id);
    if (transferIndex < 0) return;
    const transfer = state.transfers[transferIndex];
    if (!['draft', 'cancelled'].includes(transfer.status)) {
        showToast('Só é possível excluir rascunhos ou transferências canceladas.', 'error');
        return;
    }
    if (!window.confirm(`Excluir a transferência ${transfer.id}? O saldo não será alterado e o histórico de movimentações será mantido.`)) return;
    state.transfers.splice(transferIndex, 1);
    if (!await persist()) return;
    render();
    showToast(`${transfer.id} excluída.`);
}

async function deleteMovement(id) {
    if (currentRole !== 'admin') {
        showToast('Somente administradores podem excluir movimentações.', 'error');
        return;
    }
    const movementIndex = state.movements.findIndex((item) => item.id === id);
    if (movementIndex < 0) return;
    if (!window.confirm('Excluir esta linha do histórico? O saldo do estoque não será alterado.')) return;
    state.movements.splice(movementIndex, 1);
    if (!await persist()) return;
    render();
    showToast('Movimentação excluída do histórico.');
}

async function onReceiveSubmit(form) {
    const data = new FormData(form);
    const transfer = state.transfers.find((item) => item.id === data.get('transferId'));
    const product = transfer && productById(transfer.productId);
    const receivedQuantity = Number(data.get('receivedQuantity'));
    if (!transfer || transfer.status !== 'shipped' || !product || !Number.isInteger(receivedQuantity) || receivedQuantity < 0) {
        showToast('Não foi possível confirmar os dados do recebimento.', 'error');
        return;
    }
    const otherReservations = state.transfers
        .filter((item) => item.productId === product.id && item.id !== transfer.id && ['separating', 'shipped'].includes(item.status))
        .reduce((sum, item) => sum + Number(item.quantity), 0);
    if (receivedQuantity > Math.max(0, Number(product.stock.central || 0) - otherReservations)) {
        showToast('A quantidade recebida excede o saldo não reservado do estoque central.', 'error');
        return;
    }
    product.stock.central = Number(product.stock.central || 0) - receivedQuantity;
    product.stock[transfer.storeId] = Number(product.stock[transfer.storeId] || 0) + receivedQuantity;
    transfer.status = 'received';
    transfer.receivedQuantity = receivedQuantity;
    const note = String(data.get('notes') || '').trim();
    const discrepancy = receivedQuantity !== transfer.quantity;
    const details = discrepancy
        ? `Divergência: pedido ${transfer.quantity}, recebido ${receivedQuantity}${note ? ` · ${note}` : ''}`
        : note || `Recebimento conferido · ${transfer.id}`;
    recordMovement({
        type: 'recebimento',
        productId: product.id,
        quantity: receivedQuantity,
        from: 'Estoque central',
        to: locationName(transfer.storeId),
        note: details,
        transferId: transfer.id
    });
    if (!await persist()) return;
    closeModal();
    render();
    showToast(discrepancy ? 'Recebimento salvo com divergência sinalizada.' : 'Recebimento confirmado.');
}

// Gera CSV separado por ponto e vírgula, com BOM para abrir corretamente em planilhas comuns.
function downloadCSV(filename, rows) {
    const csv = rows.map((row) => row.map((value) => {
        const text = String(value ?? '');
        const safeText = typeof value === 'string' && /^\s*[=+\-@]/.test(text) ? `'${text}` : text;
        return `"${safeText.replace(/"/g, '""')}"`;
    }).join(';')).join('\r\n');
    const blob = new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

function exportStock() {
    const locations = [{ id: 'central', name: 'Estoque central' }, ...state.stores.map((store) => ({ id: store.id, name: store.name }))];
    const rows = [[
        'Produto', 'Categoria', 'Unidade', 'Estoque mínimo', 'Custo unitário',
        ...locations.flatMap((location) => [`${location.name} - Quantidade`, `${location.name} - Valor`]),
        'Total de unidades', 'Valor total'
    ]];
    state.products.forEach((product) => rows.push([
        product.name, product.category, product.unit, product.minStock,
        productUnitCost(product) ?? '',
        ...locations.flatMap((location) => [
            Number(product.stock[location.id] || 0),
            productLocationValue(product, location.id) ?? ''
        ]),
        productTotal(product),
        productUnitCost(product) === null ? '' : productTotal(product) * productUnitCost(product)
    ]));
    downloadCSV('relatorio-estoque.csv', rows);
    showToast('Relatório CSV exportado.');
}

// Filtra pelo calendário local e inclui o dia final inteiro no período selecionado.
function exportMovementsForPeriod(form) {
    const values = new FormData(form);
    const startValue = String(values.get('startDate') || '');
    const endValue = String(values.get('endDate') || '');
    const start = new Date(`${startValue}T00:00:00`);
    const end = new Date(`${endValue}T23:59:59.999`);
    if (!startValue || !endValue || Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start > end) {
        showToast('Informe um período válido, com a data inicial antes da data final.', 'error');
        return;
    }

    const movements = state.movements
        .filter((movement) => {
            const createdAt = new Date(movement.createdAt).getTime();
            return Number.isFinite(createdAt) && createdAt >= start.getTime() && createdAt <= end.getTime();
        })
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    const movementLabels = { recebimento: 'Recebimento', ajuste: 'Ajuste', separacao: 'Transferência', contagem: 'Contagem semanal' };
    const rows = [['Data e hora', 'Tipo', 'Produto', 'Quantidade', 'Unidade', 'Origem', 'Destino', 'Detalhes', 'Transferência']];
    movements.forEach((movement) => {
        const product = productById(movement.productId);
        rows.push([
            new Date(movement.createdAt).toLocaleString('pt-BR'),
            movementLabels[movement.type] || movement.type,
            product?.name || 'Produto removido',
            Number(movement.quantity),
            product?.unit || '',
            movement.from || '',
            movement.to || '',
            movement.note || '',
            movement.transferId || ''
        ]);
    });

    downloadCSV(`movimentacoes_${startValue}_a_${endValue}.csv`, rows);
    closeModal();
    showToast(movements.length
        ? `${movements.length} movimentações exportadas.`
        : 'Nenhuma movimentação nesse período; o CSV contém apenas os cabeçalhos.');
}

// A delegação de eventos permite tratar também os botões criados dinamicamente pelos renderizadores.
async function handleClick(event) {
    if (syncInProgress) return;
    const viewLink = event.target.closest('[data-view]');
    if (viewLink) {
        event.preventDefault();
        setView(viewLink.dataset.view);
        return;
    }
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const { action } = button.dataset;
    if (action === 'open-transfer') openTransferModal(button.dataset.store || '');
    else if (action === 'open-product') openProductModal();
    else if (action === 'open-cost') openProductCostModal(button.dataset.product);
    else if (action === 'open-adjustment') openAdjustmentModal(button.dataset.product, button.dataset.location);
    else if (action === 'open-store') {
        selectedStoreId = button.dataset.store;
        setView('store-detail');
    } else if (action === 'advance-transfer') await advanceTransfer(button.dataset.transfer);
    else if (action === 'cancel-transfer') await cancelTransfer(button.dataset.transfer);
    else if (action === 'delete-transfer') await deleteTransfer(button.dataset.transfer);
    else if (action === 'delete-movement') await deleteMovement(button.dataset.movement);
    else if (action === 'open-receive') {
        const transfer = state.transfers.find((item) => item.id === button.dataset.transfer);
        if (transfer) openReceiveModal(transfer);
    } else if (action === 'review-request') {
        openRequestReviewModal(button.dataset.request);
    } else if (action === 'refresh-requests') {
        try {
            await refreshStockroomRequests();
            render();
        } catch (error) {
            console.error('Falha ao atualizar solicitações:', error);
            showToast(`Não foi possível atualizar os pedidos: ${error.message}`, 'error');
        }
    } else if (action === 'refresh-counts') {
        try {
            await refreshStockroomCounts();
            render();
        } catch (error) {
            console.error('Falha ao atualizar contagens:', error);
            showToast(`Não foi possível atualizar as contagens: ${error.message}`, 'error');
        }
    } else if (action === 'review-stock-count') {
        await reviewStockroomCount(button.dataset.count, button.dataset.decision);
    } else if (action === 'close-modal') closeModal();
    else if (action === 'export-stock') exportStock();
    else if (action === 'open-movement-export') openMovementExportModal();
    else if (action === 'reset-demo') {
        if (window.confirm('Restaurar os dados de exemplo? Os dados salvos neste navegador serão substituídos.')) {
            state = createDemoState();
            if (!await persist()) return;
            setView('dashboard');
            showToast('Dados demonstrativos restaurados.');
        }
    } else if (action === 'backdrop-close' && event.target === button) closeModal();
}

document.addEventListener('click', handleClick);
// Cada formulário dinâmico é encaminhado para seu manipulador específico.
document.addEventListener('submit', async (event) => {
    if (event.target.id === 'auth-form') {
        event.preventDefault();
        if (supabaseClient) await signIn(event.target);
        return;
    }
    if (syncInProgress) {
        event.preventDefault();
        return;
    }
    const handlers = {
        'transfer-form': onTransferSubmit,
        'stock-request-form': onStockRequestSubmit,
        'stock-count-form': onStockCountSubmit,
        'product-form': onProductSubmit,
        'product-cost-form': onProductCostSubmit,
        'adjust-form': onAdjustmentSubmit,
        'receive-form': onReceiveSubmit,
        'movement-export-form': exportMovementsForPeriod
    };
    const handler = handlers[event.target.id];
    if (event.target.id === 'request-review-form') {
        event.preventDefault();
        await onRequestReviewSubmit(event.target, event.submitter?.value);
        return;
    }
    if (!handler) return;
    event.preventDefault();
    await handler(event.target);
});
document.addEventListener('change', (event) => {
    if (event.target.id === 'stock-location') {
        stockLocation = event.target.value;
        renderView();
    } else if (event.target.id === 'transfer-status-filter') {
        transferStatusFilter = event.target.value;
        renderView();
    } else if (event.target.id === 'transfer-store-filter') {
        transferStoreFilter = event.target.value;
        renderView();
    } else if (event.target.id === 'movement-filter') {
        movementTypeFilter = event.target.value;
        renderView();
    }
});
document.getElementById('global-search').addEventListener('input', (event) => {
    searchTerm = event.target.value;
    renderView();
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        document.getElementById('global-search').focus();
    }
});

document.getElementById('signout-button').addEventListener('click', signOut);
initializeApp().catch((error) => {
    console.error('Não foi possível inicializar o estoque:', error);
    showAuthGate(`Falha ao conectar ao Supabase: ${error.message}`);
});
