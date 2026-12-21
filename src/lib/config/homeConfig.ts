// Type definitions
interface HeroButton {
	text: string;
	href: string;
	type: string;
}

interface Hero {
	title: string;
	subtitle: string;
	description: string;
	buttons: HeroButton[];
}

interface About {
	title: string;
	lead: string;
	description: string;
	subDescription: string;
}

interface Skill {
	icon: string;
	title: string;
	technologies: string;
	description: string;
}

interface Footer {
	styleGuide: string;
	copyright: string;
}

interface HomeConfig {
	hero: Hero;
	about: About;
	skills: Skill[];
	footer: Footer;
}

// Home page configuration with multilingual support
export const homeConfig: Record<string, HomeConfig> = {
	EN: {
		hero: {
			title: "Hi, I'm Santiago!",
			subtitle: "Software Engineer",
			description: "Software Engineer specializing in Rails, React JS, Node JS, and TypeScript. Focused on user-centric solutions, mobile app deployment, and performance optimization.",
			buttons: [
				{
					text: "Download CV",
					href: "/about",
					type: "primary"
				},
				{
					text: "View Projects",
					href: "/projects",
					type: "secondary"
				}
			]
		},
		about: {
			title: "About Me",
			lead: "",
			description: "",
			subDescription: ""
		},
		skills: [
			{
				icon: "🤖",
				title: "AI & Machine Learning",
				technologies: "Vertex AI, Gemini, AWS Bedrock, RAG, MCP",
				description: "I build AI recommendation systems and use Claude Code, Cursor, and GitHub Copilot to support development."
			},
			{
				icon: "💻",
				title: "Full Stack Development",
				technologies: "Ruby on Rails, Python, React, TypeScript, PostgreSQL, Redis",
				description: "I take web features from design through production, including user interfaces, APIs, and database design."
			},
			{
				icon: "📱",
				title: "Mobile Development",
				technologies: "React Native, Capacitor, iOS, Android, CI/CD",
				description: "I ship iOS and Android apps and improve the build pipelines that keep releases reliable."
			},
			{
				icon: "🚀",
				title: "Startup Experience",
				technologies: "End-to-end delivery, rapid iteration",
				description: "I work with product and design to turn requirements into releases and refine them based on feedback."
			},
			{
				icon: "🏗️",
				title: "System Architecture",
				technologies: "Microservices, modular monoliths, event-driven systems",
				description: "I design systems around clear boundaries, maintainability, and the needs of the product."
			},
			{
				icon: "💡",
				title: "Technical Consulting",
				technologies: "Architecture decisions, code reviews, testing",
				description: "I help teams weigh technical trade-offs, review code, and improve test coverage."
			},
			{
				icon: "☁️",
				title: "Cloud Services",
				technologies: "AWS, Google Cloud, Docker, Terraform",
				description: "I hold cloud architecture certifications from AWS and Google Cloud and build cloud infrastructure with containers, serverless services, and infrastructure as code."
			}
		],
		footer: {
			styleGuide: "Style Guide",
			copyright: `© ${new Date().getFullYear()} Santiago Toquica Yanguas. All rights reserved.`
		}
	},
	ES: {
		hero: {
			title: "¡Hola, soy Santiago!",
			subtitle: "Software Engineer",
			description: "Software Engineer especializado en Rails, React JS, Node JS y TypeScript. Enfocado en soluciones centradas en el usuario, despliegue de aplicaciones móviles y optimización de rendimiento.",
			buttons: [
				{
					text: "Descargar CV",
					href: "/about",
					type: "primary"
				},
				{
					text: "Ver Proyectos",
					href: "/projects",
					type: "secondary"
				}
			]
		},
		about: {
			title: "Sobre Mí",
			lead: "",
			description: "",
			subDescription: ""
		},
		skills: [
			{
				icon: "🤖",
				title: "IA y Aprendizaje Automático",
				technologies: "Vertex AI, Gemini, AWS Bedrock, RAG, MCP",
				description: "Desarrollo sistemas de recomendación con IA y uso Claude Code, Cursor y GitHub Copilot como apoyo durante el desarrollo."
			},
			{
				icon: "💻",
				title: "Desarrollo Full Stack",
				technologies: "Ruby on Rails, Python, React, TypeScript, PostgreSQL, Redis",
				description: "Llevo funcionalidades web desde el diseño hasta producción, incluidas interfaces, APIs y diseño de bases de datos."
			},
			{
				icon: "📱",
				title: "Desarrollo Móvil",
				technologies: "React Native, Capacitor, iOS, Android, CI/CD",
				description: "Publico aplicaciones para iOS y Android y mejoro los procesos de compilación para lograr lanzamientos más fiables."
			},
			{
				icon: "🚀",
				title: "Experiencia en Startups",
				technologies: "Entrega de principio a fin, iteración rápida",
				description: "Colaboro con producto y diseño para llevar los requisitos a producción y mejorar las entregas con base en los comentarios recibidos."
			},
			{
				icon: "🏗️",
				title: "Arquitectura de Sistemas",
				technologies: "Microservicios, monolitos modulares, sistemas orientados a eventos",
				description: "Diseño sistemas con límites claros, facilidad de mantenimiento y atención a las necesidades del producto."
			},
			{
				icon: "💡",
				title: "Consultoría Técnica",
				technologies: "Decisiones de arquitectura, revisión de código, pruebas",
				description: "Ayudo a los equipos a evaluar alternativas técnicas, revisar código y ampliar la cobertura de pruebas."
			},
			{
				icon: "☁️",
				title: "Servicios en la Nube",
				technologies: "AWS, Google Cloud, Docker, Terraform",
				description: "Cuento con certificaciones de arquitectura de AWS y Google Cloud y desarrollo infraestructura con contenedores, servicios sin servidor e infraestructura como código."
			}
		],
		footer: {
			styleGuide: "Guía de Estilos",
			copyright: `© ${new Date().getFullYear()} Santiago Toquica Yanguas. Todos los derechos reservados.`
		}
	}
};

// Helper functions to update home config
export const updateHero = (heroData: Partial<Hero>, language = 'EN') => {
	Object.assign(homeConfig[language].hero, heroData);
};

export const updateAbout = (aboutData: Partial<About>, language = 'EN') => {
	Object.assign(homeConfig[language].about, aboutData);
};

export const updateSkills = (skillsData: Skill[], language = 'EN') => {
	homeConfig[language].skills = skillsData;
};

export const addSkill = (skill: Skill, language = 'EN') => {
	homeConfig[language].skills.push(skill);
};

export const removeSkill = (index: number, language = 'EN') => {
	homeConfig[language].skills.splice(index, 1);
};

export const updateSkill = (index: number, skill: Skill, language = 'EN') => {
	homeConfig[language].skills[index] = skill;
};

// Helper function to get config for specific language
export const getConfig = (language = 'EN') => {
	return homeConfig[language] || homeConfig['EN'];
};

// Export the default config for reference
export { homeConfig as defaultHomeConfig }; 