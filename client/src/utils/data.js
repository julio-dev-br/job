import {
    Search,
    Users,
    FileText,
    MessageSquare,
    BarChart3,
    Shield,
    Clock,
    Award,
    Briefcase,
    Building2,
    LayoutDashboard,
    Plus
} from 'lucide-react';

export const jobSeekerFeatures = [
    {
        icon: Search,
        title: "Correspondência inteligente",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Earum quidem voluptate reiciendis ducimus nemo. Nesciunt soluta repellat alias omnis eos!",
    },
    {
        icon: FileText,
        title: "Construtor de currículo",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Earum quidem voluptate reiciendis ducimus nemo. Nesciunt soluta repellat alias omnis eos!",
    },
    {
        icon: MessageSquare,
        title: "Comunicação direta",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Earum quidem voluptate reiciendis ducimus nemo. Nesciunt soluta repellat alias omnis eos!",
    },
    {
        icon: Award,
        title: "Avaliação de habilidades",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Earum quidem voluptate reiciendis ducimus nemo. Nesciunt soluta repellat alias omnis eos!",
    },
];

export const employerFeatures = [
    {
        icon: Users,
        title: "Acesso à talentos",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Earum quidem voluptate reiciendis ducimus nemo. Nesciunt soluta repellat alias omnis eos!",
    },
    {
        icon: BarChart3,
        title: "Painel de análise",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Earum quidem voluptate reiciendis ducimus nemo. Nesciunt soluta repellat alias omnis eos!",
    },
    {
        icon: Shield,
        title: "Candidatos verificados",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Earum quidem voluptate reiciendis ducimus nemo. Nesciunt soluta repellat alias omnis eos!",
    },
    {
        icon: Clock,
        title: "Contratação rápida",
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Earum quidem voluptate reiciendis ducimus nemo. Nesciunt soluta repellat alias omnis eos!",
    },
];

// Navigation items configuration
export const NAVIGATION_MENU = [
    { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
    { id: "publicar", name: "Publicar vaga", icon: Plus },
    { id: "gerenciar", name: "Gerenciar vaga", icon: Briefcase },
    { id: "perfil-empresa", name: "Perfil da empresa", icon: Building2 },
];

// Categories and job types
export const CATEGORIES = [
    { value: "Engenharia", label: "Engenharia" },
    { value: "Designer", label: "Designer" },
    { value: "Marketing", label: "Marketing" },
    { value: "Compras", label: "Compras" },
    { value: "TI & Software", label: "TI & Software" },
    { value: "Atendimento ao cliente", label: "Atendimento ao cliente" },
    { value: "Produto", label: "Produto" },
    { value: "Operação", label: "Operação" },
    { value: "Financeiro", label: "Financeiro" },
    { value: "RH", label: "Recursos Humanos" },
    { value: "Outros", label: "Outros" },
];

export const JOB_TYPES = [
    { value: "Remoto", label: "Remoto" },
    { value: "Tempo integral", label: "Tempo integral" },
    { value: "Meio período", label: "Meio período" },
    { value: "Contrato", label: "Contrato" },
    { value: "Estagiário", label: "Estagiário" },
];

export const SALARY_RANGES = [
    "Menor que R$10.000",
    "De R$10.000 à R$15.000",
    "Maior que R$15.000",
];