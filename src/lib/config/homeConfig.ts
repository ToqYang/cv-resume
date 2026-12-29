export interface HomeCapability {
	id:
		| 'ai'
		| 'full-stack'
		| 'mobile'
		| 'startups'
		| 'architecture'
		| 'consulting'
		| 'cloud'
		| 'communication';
	title: string;
	summary: string;
	technologies: string;
	description: string;
}

export interface HomeInspectorLabels {
	title: string;
	select: string;
	module: string;
	active: string;
	stack: string;
	specification: string;
	previous: string;
	next: string;
}

interface HomeContent {
	title: string;
	role: string;
	description: string;
	cv: string;
	projects: string;
	status: string;
	inspector: HomeInspectorLabels;
	skills: readonly HomeCapability[];
}

export const homeConfig = {
	EN: {
		title: "Hi, I'm Santiago!",
		role: 'Software Engineer',
		description:
			'Full-Stack & Mobile Developer with 5+ years of experience leveraging AI-powered tools (Cursor, GitHub Copilot, AWS Bedrock) to build digital products that improve adoption and shorten operational workflows. Skilled in handling SQL/NoSQL databases and cloud services, combining user insight with AI-augmented development to enable faster delivery, smarter collaboration, and impactful results through modern technologies and workflows.',
		cv: 'View CV',
		projects: 'View Projects',
		status: '5+ YRS · GCP/AWS',
		inspector: {
			title: 'ABOUT ME — 08_CAPABILITIES.SYS',
			select: 'SELECT MODULE',
			module: 'MODULE',
			active: 'Active Capability',
			stack: 'Stack & Focus',
			specification: 'Specification',
			previous: 'Prev',
			next: 'Next'
		},
		skills: [
			{
				id: 'ai',
				title: 'AI & Machine Learning',
				summary: 'Vertex AI · Gemini · RAG',
				technologies: 'Vertex AI · Gemini · AWS Bedrock · RAG · MCP',
				description:
					'I build AI recommendation systems and use Claude Code, Cursor, and GitHub Copilot to support development.'
			},
			{
				id: 'full-stack',
				title: 'Full Stack Development',
				summary: 'Rails · Python · React · TS',
				technologies: 'Ruby on Rails · Python · React · TypeScript · PostgreSQL · Redis',
				description:
					'I take web features from design through production, including user interfaces, APIs, and database design.'
			},
			{
				id: 'mobile',
				title: 'Mobile Development',
				summary: 'React Native · iOS · Android',
				technologies: 'React Native · Capacitor · iOS · Android · CI/CD',
				description:
					'I ship iOS and Android apps and improve the build pipelines that keep releases reliable.'
			},
			{
				id: 'startups',
				title: 'Startup Experience',
				summary: 'End-to-end · Rapid iteration',
				technologies: 'End-to-end delivery · rapid iteration',
				description:
					'I work with product and design to turn requirements into releases and refine them based on feedback.'
			},
			{
				id: 'architecture',
				title: 'System Architecture',
				summary: 'Microservices · Event-driven',
				technologies: 'Microservices · modular monoliths · event-driven systems',
				description:
					'I design systems around clear boundaries, maintainability, and the needs of the product.'
			},
			{
				id: 'consulting',
				title: 'Technical Consulting',
				summary: 'Trade-offs · Code reviews',
				technologies: 'Architecture decisions · code reviews · testing',
				description:
					'I help teams weigh technical trade-offs, review code, and improve test coverage.'
			},
			{
				id: 'cloud',
				title: 'Cloud Services',
				summary: 'AWS · Google Cloud · Docker · Terraform',
				technologies: 'AWS · Google Cloud · Docker · Terraform',
				description:
					'I hold cloud architecture certifications from AWS and Google Cloud and build cloud infrastructure with containers, serverless services, and infrastructure as code.'
			},
			{
				id: 'communication',
				title: 'Soft Skills',
				summary: 'Collaboration · Clear recommendations',
				technologies: 'Stakeholder communication · Trade-offs · Decision support',
				description:
					'I adapt my communication for engineering teams and non-technical stakeholders. I help leaders make informed decisions by explaining options, risks, and business impact in plain language and recommending a path forward. At Ansira, I helped turn campaign setup into a guided workflow and worked with QA to validate it end to end. The workflow cut manual setup time by about 40%.'
			}
		]
	},
	ES: {
		title: '¡Hola, soy Santiago!',
		role: 'Ingeniero de software',
		description:
			'Desarrollador Full-Stack y Móvil con más de 5 años de experiencia que aprovecha herramientas potenciadas por IA (Cursor, GitHub Copilot, AWS Bedrock) para crear productos digitales que mejoran la adopción y agilizan los procesos operativos. Experto en el manejo de bases de datos SQL/NoSQL y servicios en la nube, combinando la comprensión del usuario con el desarrollo aumentado por IA para permitir entregas más rápidas, colaboración más inteligente y resultados impactantes a través de tecnologías y flujos de trabajo modernos.',
		cv: 'Ver CV',
		projects: 'Ver proyectos',
		status: '5+ AÑOS · GCP/AWS',
		inspector: {
			title: 'SOBRE MÍ — 08_CAPABILITIES.SYS',
			select: 'SELECCIONAR MÓDULO',
			module: 'MÓDULO',
			active: 'Capacidad activa',
			stack: 'Tecnologías y enfoque',
			specification: 'Especificación',
			previous: 'Anterior',
			next: 'Siguiente'
		},
		skills: [
			{
				id: 'ai',
				title: 'IA y Aprendizaje Automático',
				summary: 'Vertex AI · Gemini · RAG',
				technologies: 'Vertex AI · Gemini · AWS Bedrock · RAG · MCP',
				description:
					'Desarrollo sistemas de recomendación con IA y uso Claude Code, Cursor y GitHub Copilot como apoyo durante el desarrollo.'
			},
			{
				id: 'full-stack',
				title: 'Desarrollo Full Stack',
				summary: 'Rails · Python · React · TS',
				technologies: 'Ruby on Rails · Python · React · TypeScript · PostgreSQL · Redis',
				description:
					'Llevo funcionalidades web desde el diseño hasta producción, incluidas interfaces, APIs y diseño de bases de datos.'
			},
			{
				id: 'mobile',
				title: 'Desarrollo Móvil',
				summary: 'React Native · iOS · Android',
				technologies: 'React Native · Capacitor · iOS · Android · CI/CD',
				description:
					'Publico aplicaciones para iOS y Android y mejoro los procesos de compilación para lograr lanzamientos más fiables.'
			},
			{
				id: 'startups',
				title: 'Experiencia en Startups',
				summary: 'De extremo a extremo · Iteración rápida',
				technologies: 'Entrega de principio a fin · iteración rápida',
				description:
					'Colaboro con producto y diseño para llevar los requisitos a producción y mejorar las entregas con base en los comentarios recibidos.'
			},
			{
				id: 'architecture',
				title: 'Arquitectura de Sistemas',
				summary: 'Microservicios · Orientado a eventos',
				technologies: 'Microservicios · monolitos modulares · sistemas orientados a eventos',
				description:
					'Diseño sistemas con límites claros, facilidad de mantenimiento y atención a las necesidades del producto.'
			},
			{
				id: 'consulting',
				title: 'Consultoría Técnica',
				summary: 'Decisiones técnicas · Revisión de código',
				technologies: 'Decisiones de arquitectura · revisión de código · pruebas',
				description:
					'Ayudo a los equipos a evaluar alternativas técnicas, revisar código y ampliar la cobertura de pruebas.'
			},
			{
				id: 'cloud',
				title: 'Servicios en la Nube',
				summary: 'AWS · Google Cloud · Docker · Terraform',
				technologies: 'AWS · Google Cloud · Docker · Terraform',
				description:
					'Cuento con certificaciones de arquitectura de AWS y Google Cloud y desarrollo infraestructura con contenedores, servicios sin servidor e infraestructura como código.'
			},
			{
				id: 'communication',
				title: 'Habilidades Blandas',
				summary: 'Colaboración · Recomendaciones claras',
				technologies:
					'Comunicación con partes interesadas · Evaluación de alternativas · Apoyo a decisiones',
				description:
					'Adapto mi comunicación a los equipos de ingeniería y a las personas sin perfil técnico. Ayudo a los líderes a tomar decisiones informadas explicando las opciones, los riesgos y el impacto para el negocio en lenguaje claro, y recomendando un camino a seguir. En Ansira, ayudé a convertir la configuración de campañas en un flujo guiado y colaboré con QA para validarlo de extremo a extremo. El flujo redujo el tiempo de configuración manual en aproximadamente un 40 %.'
			}
		]
	}
} satisfies Record<'EN' | 'ES', HomeContent>;

export const homeOutcomes = [
	{
		id: 'payments',
		EN: { label: 'Transactions using virtual coins', value: '80%+' },
		ES: { label: 'Transacciones con monedas virtuales', value: '80 %+' }
	},
	{
		id: 'benefits',
		EN: { label: 'Benefits processing', value: '3–5 days → ~1 hour' },
		ES: { label: 'Generación de beneficios', value: '3–5 días → ~1 hora' }
	},
	{
		id: 'users',
		EN: { label: 'HANU FIT monthly active users', value: '20K+' },
		ES: { label: 'Usuarios activos al mes en HANU FIT', value: '20 mil+' }
	},
	{
		id: 'coverage',
		EN: { label: 'RSpec coverage at Symplifica', value: '>85%' },
		ES: { label: 'Cobertura de RSpec en Symplifica', value: '>85 %' }
	}
] as const;
