import { getCvConfig } from './cvConfig';

const updates = {
	EN: {
		skills: [
			'Backend & Frontend: Ruby on Rails, Python, REST APIs, SQL/NoSQL, Stimulus/Reflex, RSpec, React.js, React Native, Redux, Material UI, Figma, microservices, modular monoliths, layered architecture, hexagonal architecture.',
			'Cloud, DevOps & AI: AWS (S3, DynamoDB, API Gateway, Lambda, Bedrock), GCP (Vertex AI, Cloud Functions, Cloud Storage, Pub/Sub), Docker, Terraform, Agentic AI, RAG, MCP, Gemini, LLMs, Cursor, Avante, GitHub Copilot, Claude Code.',
			'Methodologies: Agile, Scrum, Shape Up, Kanban, Basecamp methodology, E2E testing, end-to-end delivery.'
		],
		hanuLocation: 'Part-time Contractor · Remote'
	},
	ES: {
		skills: [
			'Backend y frontend: Ruby on Rails, Python, APIs REST, SQL/NoSQL, Stimulus/Reflex, RSpec, React.js, React Native, Redux, Material UI, Figma, microservicios, monolitos modulares, arquitectura por capas, arquitectura hexagonal.',
			'Nube, DevOps e IA: AWS (S3, DynamoDB, API Gateway, Lambda, Bedrock), GCP (Vertex AI, Cloud Functions, Cloud Storage, Pub/Sub), Docker, Terraform, IA agéntica, RAG, MCP, Gemini, LLM, Cursor, Avante, GitHub Copilot, Claude Code.',
			'Metodologías: Agile, Scrum, Shape Up, Kanban, metodología Basecamp, pruebas de extremo a extremo (E2E), responsabilidad integral de la entrega.'
		],
		hanuLocation: 'Part-time Contractor · Remoto'
	}
};

const roles = new Map([
	[
		'Ansira',
		{
			title: 'Senior Full-Stack Engineer',
			period: 'Apr 2026 – Oct 2026',
			EN: [
				'Engineered AI-powered recommendations with GCP, Vertex AI, Gemini, LLMs, and data encoding to improve campaign planning across 10+ brands and local partners.',
				'Streamlined recommendation delivery with AWS Lambda, configurable data transformations, and an interactive wizard, cutting manual campaign setup time by ~40%.',
				'Strengthened platform reliability with 524+ unit tests, Claude Code-assisted development, and end-to-end testing with QA.'
			],
			ES: [
				'Diseñé recomendaciones de marketing con IA mediante GCP, Vertex AI, Gemini, LLM y codificación de datos para mejorar la planificación de campañas de 10+ marcas y socios locales.',
				'Automaticé la entrega de recomendaciones con AWS Lambda, transformaciones de datos configurables y un asistente interactivo, lo que redujo el tiempo de configuración manual de campañas en ~40 %.',
				'Reforcé la fiabilidad de la plataforma con 524 o más pruebas unitarias, desarrollo asistido por Claude Code y pruebas de extremo a extremo con QA.'
			]
		}
	],
	[
		'The Data Culture',
		{
			title: 'Senior Software Engineer',
			period: 'Nov 2024 – Mar 2026',
			EN: [
				'Integrated virtual coin payments into checkout, driving adoption in 80%+ of platform transactions.',
				'Developed gamification features with 5+ reusable API endpoints to improve user engagement and retention.',
				'Remediated 100% of exposed secrets in source control and strengthened secrets management to close security compliance gaps and protect user trust.'
			],
			ES: [
				'Integré pagos con monedas virtuales en el proceso de compra, lo que llevó a su adopción en más del 80 % de las transacciones de la plataforma.',
				'Desarrollé funciones de gamificación con 5 o más endpoints de API reutilizables para mejorar la participación y la retención de usuarios.',
				'Corregí el 100 % de los casos de exposición de secretos en el control de versiones y reforcé su gestión para subsanar brechas de cumplimiento y proteger la confianza de los usuarios.'
			]
		}
	],
	[
		'HANU FIT',
		{
			title: 'Full-Stack Mobile Developer',
			period: 'Feb 2022 – Jul 2024',
			EN: [
				'Scaled Avianca’s Star Alliance sports recommender by building API endpoints and optimizing database queries and joins, adding 2,000 users (~12%).',
				'Accelerated partner onboarding with Material UI design tokens and scalable database architecture, enabling 15+ integrations and supporting 20,000+ monthly active users.',
				'Stabilized iOS and Android releases by improving CI/CD build pipelines, reaching 85% production build success and cutting failures by ~70%.'
			],
			ES: [
				'Amplié el alcance del recomendador deportivo de Avianca (Star Alliance) con endpoints de API y optimización de consultas y joins, lo que sumó 2.000 usuarios (~12 %).',
				'Agilicé la incorporación de socios con tokens de diseño de Material UI y una arquitectura de datos escalable, lo que permitió al menos 15 integraciones y dio soporte a 20.000 o más usuarios activos mensuales.',
				'Estabilicé los lanzamientos de iOS y Android al mejorar los procesos de CI/CD, con un 85 % de compilaciones de producción exitosas y cerca de un 70 % menos de fallos.'
			]
		}
	],
	[
		'Symplifica',
		{
			title: 'Semi-Senior Backend Developer',
			period: 'Feb 2022 – Jul 2023',
			EN: [
				'Established a benefits generation pipeline with Rails metaprogramming, generators, and Stimulus/Reflex, reducing turnaround from 3–5 days to ~1 hour.',
				'Streamlined Git workflows using the Basecamp methodology and expanded RSpec suites, improving release stability and raising test coverage to >85%.',
				'Refactored core payroll workflows to improve performance and maintainability, reducing processing errors by ~40%.'
			],
			ES: [
				'Automaticé la generación de beneficios con metaprogramación en Rails, generadores y Stimulus/Reflex, lo que redujo el plazo de 3 a 5 días a ~1 hora.',
				'Agilicé los flujos de Git con la metodología Basecamp y amplié las pruebas con RSpec, mejorando la estabilidad de las entregas y elevando la cobertura por encima del 85 %.',
				'Refactoricé los flujos centrales de nómina para mejorar su rendimiento y mantenimiento, lo que redujo los errores de procesamiento en aproximadamente un 40 %.'
			]
		}
	],
	[
		'Adler Social',
		{
			title: 'Full-Stack Developer',
			period: 'Nov 2020 – Dec 2021',
			EN: [
				'Created a rules-based review flow with React, Redux, and backend APIs, using star ratings and prefilled phrases to lift conversions by ~22%.',
				'Redesigned the mobile experience in Adobe XD and implemented it in React Native, growing adoption from 30% to 72%.',
				'Improved team coordination with Agile and Scrum practices, speeding up project delivery by ~30%.'
			],
			ES: [
				'Desarrollé un flujo de reseñas con React, Redux y APIs de backend, con calificaciones por estrellas y frases precargadas que aumentaron las conversiones en cerca de un 22 %.',
				'Rediseñé la experiencia móvil en Adobe XD y la implementé en React Native, lo que elevó la adopción del 30 % al 72 %.',
				'Mejoré la coordinación del equipo con prácticas ágiles y Scrum, lo que aceleró la entrega de proyectos en cerca de un 30 %.'
			]
		}
	]
]);

const educationPeriods = ['Jun 2019 – Apr 2021', 'Jan 2017 – Dec 2018'];
const projectDescriptions = {
	EN: [
		'Built a command-line interpreter to manage Airbnb data objects, serialization, and storage.',
		'The _printf function implements standard printf formatting in C using variadic arguments.',
		'Implemented a Unix shell in C for command execution and process management, modeled on the 1971 Thompson shell.',
		'Built a machine-language simulator that executes Simpletron instructions.'
	],
	ES: [
		'Desarrollé un intérprete de comandos para gestionar objetos de Airbnb, su serialización y almacenamiento.',
		'La función _printf implementa el formato de printf en C con argumentos variádicos.',
		'Implementé un shell Unix en C para ejecutar comandos y gestionar procesos, inspirado en el shell de Thompson de 1971.',
		'Desarrollé un simulador de lenguaje máquina que ejecuta instrucciones Simpletron.'
	]
};

export const getNewCvConfig = (language = 'EN'): ReturnType<typeof getCvConfig> => {
	const config = getCvConfig(language);
	const locale = language === 'ES' ? 'ES' : 'EN';
	const { skills, hanuLocation } = updates[locale];
	const summary =
		locale === 'EN'
			? 'Software Engineer with 5+ years of experience owning web, mobile, and AI-powered delivery from architecture through production. AWS and Google Cloud Certified Architect working with Ruby on Rails, Python, React/React Native, AWS, and GCP. Enabled 15+ partner integrations supporting 20K+ monthly active users, drove 80%+ payment adoption, and cut core workflow time from 3–5 days to ~1 hour.'
			: 'Ingeniero de software con más de 5 años de experiencia a cargo de la entrega de aplicaciones web, móviles y con IA, desde la arquitectura hasta producción. Arquitecto certificado por AWS y Google Cloud, con experiencia en Ruby on Rails, Python, React/React Native, AWS y GCP. Habilité 15+ integraciones que soportan 20.000+ usuarios activos mensuales, impulsé la adopción de pagos al 80 %+ y reduje flujos clave de 3 a 5 días a ~1 hora.';

	return {
		...config,
		personal: { ...config.personal, title: 'Software Engineer' },
		sections: {
			...config.sections,
			skills: { ...config.sections.skills, content: skills.join('\n') },
			summary: { ...config.sections.summary, content: summary },
			projects: {
				...config.sections.projects,
				items: config.sections.projects.items.map((project, index) => ({
					...project,
					description: projectDescriptions[locale][index]
				}))
			},
			education: {
				...config.sections.education,
				items: config.sections.education.items.map((item, index) => ({
					...item,
					period: educationPeriods[index]
				}))
			},
			training: {
				...config.sections.training,
				title: locale === 'ES' ? 'Certificaciones' : 'Certifications',
				items: [
					{
						name: 'Google Cloud Certified Professional Cloud Architect',
						institution: 'Google',
						link: 'https://www.credly.com/badges/667eaaa9-4be1-4745-9cc3-b3cbd56687ea/public_url'
					},
					...config.sections.training.items
				]
			},
			experience: {
				...config.sections.experience,
				items: config.sections.experience.items.map((job) => {
					const company = job.company.split(' · ')[0];
					const role = roles.get(company);
					if (!role) return job;

					return {
						...job,
						title: role.title,
						period: role.period,
						description: '',
						location: company === 'HANU FIT' ? hanuLocation : job.location,
						achievements: role[locale]
					};
				})
			}
		}
	};
};
