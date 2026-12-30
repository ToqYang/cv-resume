export const ansiraExperience = {
	EN: {
		title: 'Sr. Full Stack Engineer',
		company: 'Ansira · Full-time',
		period: 'Apr 2026 - Oct 2026 · 7 mos',
		location: 'Missouri, United States · Remote',
		description:
			'Developed AI-powered marketing solutions to help brands and local partners improve marketing strategies and streamline campaign execution.',
		achievements: [
			'Enhanced AI-driven marketing recommendations using GCP, Vertex AI, Gemini, LLMs, and data encoding.',
			'Streamlined AI-powered recommendation delivery through AWS Lambda, configurable data transformations, and an interactive wizard.',
			'Improved platform reliability through 524+ unit tests, AI-assisted development with Claude Code, and E2E testing with QA.'
		]
	},
	ES: {
		title: 'Ingeniero Full Stack Sr.',
		company: 'Ansira · Tiempo completo',
		period: 'Abr 2026 - Oct 2026 · 7 meses',
		location: 'Misuri, Estados Unidos · Remoto',
		description:
			'Desarrollé soluciones de marketing con IA para ayudar a marcas y socios locales a mejorar sus estrategias de marketing y agilizar la ejecución de campañas.',
		achievements: [
			'Mejoré las recomendaciones de marketing basadas en IA con GCP, Vertex AI, Gemini, modelos de lenguaje de gran tamaño (LLM) y codificación de datos.',
			'Agilicé la entrega de recomendaciones generadas con IA mediante AWS Lambda, transformaciones de datos configurables y un asistente interactivo.',
			'Mejoré la fiabilidad de la plataforma con más de 524 pruebas unitarias, desarrollo asistido por IA con Claude Code y pruebas de extremo a extremo (E2E) con el equipo de QA.'
		]
	}
};

// CV page configuration with comprehensive content structure
export const cvConfig = {
	EN: {
		meta: {
			title: 'About - Santiago Toquica Yanguas',
			description: 'Software Engineer - Santiago Toquica Yanguas'
		},
		personal: {
			name: 'Santiago Toquica Yanguas',
			title: 'Software Engineer',
			contactInfo: [
				{
					icon: '📞',
					text: '+57 3156446539',
					link: 'https://wa.me/573156446539?text=Hi%2C%20I%27m%20interested%20in%20your%20profile%20and%20would%20like%20to%20talk.'
				},
				{
					icon: '📧',
					text: 'santitoya2001@gmail.com',
					link: 'mailto:santitoya2001@gmail.com'
				},
				{
					icon: '💼',
					text: 'LinkedIn',
					link: 'https://www.linkedin.com/in/toqyang'
				},
				{
					icon: '🐙',
					text: 'GitHub',
					link: 'https://github.com/ToqYang'
				}
			]
		},
		sections: {
			skills: {
				title: 'Skills',
				description: 'Technical skills and competencies',
				content:
					'Agentic AI, AI Code(Cursor, Avante), RAG, MCP, Ruby on Rails/Python (secure API development), React JS/React Native (responsive UIs), AWS S3/DynamoDB/API Gateway/Lambda (scalable cloud architectures), Docker/Terraform (containerized deployments & IaC), RSpec (test coverage >85%), Figma/Adobe XD (user-centered design), Agile/Scrum/Shape Up/Kanban (on-time delivery of 15+ partner integrations).'
			},
			summary: {
				title: 'Summary',
				description: 'Professional summary and overview',
				content:
					'A technology enthusiast, Santiago is a Full-Stack and Mobile Developer with over 5 years of experience, specializing in AWS, SQL/NoSQL databases, and AI-powered development (Cursor, GitHub Copilot, AWS Bedrock). He has led projects that increased user adoption by 98% and reduced process times by 96.5%, driving efficiency, innovation, and sustainable business results.'
			},
			experience: {
				title: 'Experience',
				description: 'Professional work experience',
				items: [
					ansiraExperience.EN,
					{
						title: 'Sr. Software Engineer',
						company: 'The Data Culture · Full-time',
						period: 'Nov 2024 - Mar 2026 · 1 yr 5 mos',
						location: 'Allen, Texas, United States · Remote',
						description:
							'I successfully transformed the client platform by implementing innovative features that greatly improved user experience and security.',
						achievements: [
							'Integrated a virtual coin payment system, leading to its adoption in over 80% of transactions.',
							'Developed gamification features with 5+ reusable endpoints, boosting user engagement and retention.',
							'Enhanced platform security by eliminating all tracked sensitive files, ensuring compliance and user trust.'
						]
					},
					{
						title: 'Full Stack Mobile Developer',
						company: 'HANU FIT',
						period: '02/2022 – 07/2024',
						location: 'Contractor/Full Time - Remote',
						achievements: [
							'Built endpoints and optimized DB queries/joins for sports recommender to Avianca(Star Alliance), increased users by +2,000 (~12%).',
							'Implemented Material UI–based design tokens and designed scalable database architecture, enabling 15+ partner integrations and supporting 20K+ monthly active users.',
							'Delivered iOS/Android apps and stabilized build pipeline, 85% production build success, reduced build failures by ~70%.'
						]
					},
					{
						title: 'SSr Backend Developer',
						company: 'Symplifica',
						period: '02/2022 - 07/2023',
						location: 'Full Time – Remote',
						achievements: [
							'Automated benefits/generator workflows using Rails metaprogramming, Stimulus/Reflex and generators, cutting generation time from 3–5 days to ~1 hour.',
							'Resolved merge conflicts and increased RSpec test coverage to >85% across files, improving code quality and production reliability, while fostering seamless team collaboration using the Basecamp methodology.',
							'Optimized code and payroll flows for peak performance, improved maintainability, reduced processing errors by ~40%, test coverage >85%.'
						]
					},
					{
						title: 'Backend Developer',
						company: 'Adler Social',
						period: '11/2020 - 12/2021',
						location: 'Full Time - Remote',
						achievements: [
							'Built React + Redux components with heuristic-driven star/review system and prefilled phrases, increased conversions by ~22%.',
							'Redesigned UI/UX in Adobe XD and implemented in React Native, increased adoption from 30% to 72% of users.',
							'Applied Agile and Scrum methodologies, enabling the team to coordinate effectively and improve project delivery speed by ~30% while increasing overall productivity.'
						]
					}
				]
			},
			education: {
				title: 'Education',
				description: 'Educational background',
				items: [
					{
						title: 'Full Stack Development',
						institution: 'Holberton School',
						period: '06/2019 – 04/2021'
					},
					{
						title: 'Products and Services Sales Technician',
						institution: 'SENA',
						period: '01/2017 – 12/2018'
					}
				]
			},
			training: {
				title: 'Training / Courses',
				description: 'Professional training and certifications',
				items: [
					{
						name: 'AWS Certified Solutions Architect – Associate',
						institution: 'AWS',
						link: 'https://www.credly.com/badges/7ab605d5-72f6-4259-a66b-cca16423c89a/public_url'
					},
					{
						name: 'Google UX Design Specialization',
						institution: 'Coursera Google',
						link: 'https://coursera.org/share/66f862ea6766d3fba455f5dcd3db3590'
					}
				]
			},
			projects: {
				title: 'Projects',
				description: 'Notable projects and contributions',
				items: [
					{
						name: 'AirBnB clone',
						description:
							'The console of the AirBnB clone is a command interpreter to manage the AirBnB objects, that allow to understand the manipulation of the information required and how is storage in the program.',
						link: 'https://github.com/ToqYang/AirBnB_clone_v4'
					},
					{
						name: 'Printf',
						description:
							'The _printf function is a custom implementation of the standard printf function in C.',
						link: 'https://github.com/ToqYang/printf'
					},
					{
						name: 'Simple shell',
						description:
							"Custom Unix shell, inspired by Ken Thompson's 1971 shell, to reinforce C programming and operating system concepts.",
						link: 'https://github.com/ToqYang/simple_shell'
					},
					{
						name: 'Simpletron Machine',
						description:
							'Developed a Simpletron Machine simulator to execute machine language instructions, demonstrating computer architecture fundamentals.',
						link: 'https://github.com/ToqYang/Programming-C_CPP-DeitelbBook/tree/main/11-file-processing/simpletron-machine'
					}
				]
			}
		},
		buttons: {
			print: 'Print CV',
			printTooltip: 'Print CV'
		},
		labels: {
			repository: 'Repository',
			period: 'Period',
			location: 'Location'
		}
	},
	ES: {
		meta: {
			title: 'Sobre Mí - Santiago Toquica Yanguas',
			description: 'Software Engineer - Santiago Toquica Yanguas'
		},
		personal: {
			name: 'Santiago Toquica Yanguas',
			title: 'Software Engineer',
			contactInfo: [
				{
					icon: '📞',
					text: '+57 3156446539',
					link: 'https://wa.me/573156446539?text=Hola%2C%20estoy%20interesado%20en%20tu%20perfil%20y%20me%20gustar%C3%ADa%20hablar.'
				},
				{
					icon: '📧',
					text: 'santitoya2001@gmail.com',
					link: 'mailto:santitoya2001@gmail.com'
				},
				{
					icon: '💼',
					text: 'LinkedIn',
					link: 'https://www.linkedin.com/in/toqyang'
				},
				{
					icon: '🐙',
					text: 'GitHub',
					link: 'https://github.com/ToqYang'
				}
			]
		},
		sections: {
			skills: {
				title: 'Habilidades',
				description: 'Habilidades técnicas y competencias',
				content:
					'Agentic AI, AI Code(Cursor, Avante), RAG, MCP, Ruby on Rails/Python (desarrollo de APIs seguras), React JS/React Native (interfaces de usuario responsivas), AWS S3/DynamoDB/API Gateway/Lambda (arquitecturas en la nube escalables), Docker/Terraform (despliegues en contenedores e IaC), RSpec (cobertura de pruebas >85%), Figma/Adobe XD (diseño centrado en el usuario), Agile/Scrum/Shape Up/Kanban (entrega puntual de más de 15 integraciones con socios).'
			},
			summary: {
				title: 'Resumen',
				description: 'Resumen profesional',
				content:
					'Amante de la tecnología, Santiago es un Desarrollador Full-Stack y Móvil con más de 5 años de experiencia, especializado en AWS, bases de datos SQL/NoSQL y desarrollo potenciado por IA (Cursor, GitHub Copilot, AWS Bedrock). Ha liderado proyectos que incrementaron la adopción de usuarios en un 98% y redujeron procesos en un 96.5%, generando eficiencia, innovación y resultados de negocio sostenibles.'
			},
			experience: {
				title: 'Experiencia',
				description: 'Experiencia laboral profesional',
				items: [
					ansiraExperience.ES,
					{
						title: 'Ingeniero sénior de software',
						company: 'The Data Culture · Tiempo completo',
						period: 'Nov 2024 - Mar 2026 · 1 año y 5 meses',
						location: 'Allen, Texas, Estados Unidos · Remoto',
						description:
							'Transformé la plataforma del cliente al implementar funciones innovadoras que mejoraron considerablemente la experiencia de usuario y la seguridad.',
						achievements: [
							'Integré un sistema de pago con monedas virtuales que se utilizó en más del 80 % de las transacciones.',
							'Desarrollé funciones de gamificación con 5 o más endpoints reutilizables, lo que aumentó la participación y la retención de usuarios.',
							'Reforcé la seguridad de la plataforma al eliminar todos los archivos sensibles bajo control de versiones, garantizando el cumplimiento y preservando la confianza de los usuarios.'
						]
					},
					{
						title: 'Desarrollador Full Stack Mobile Developer',
						company: 'HANU FIT',
						period: '02/2022 – 07/2024',
						location: 'Contratista/Tiempo Completo - Remoto',
						achievements: [
							'Colaboré en el desarrollo front-end y back-end, creando endpoints, consultas de base de datos y joins para un sistema de recomendación de contenido deportivo para Avianca, miembro de Star Alliance.',
							'Implementé tokens de diseño con fácil personalización basados en Material UI con ecosistema React y ayudé a diseñar la arquitectura de base de datos para una integración fluida de socios.',
							'Desarrollé aplicación iOS y Android para publicación en App Store y Google Play Store, logré 85% de tasa de éxito en compilaciones de producción de aplicaciones móviles, resolviendo todos los fallos.'
						]
					},
					{
						title: 'SSr Backend Developer',
						company: 'Symplifica',
						period: '02/2022 - 07/2023',
						location: 'Tiempo Completo – Remoto',
						achievements: [
							'Optimicé el sistema de gestión de clientes, aumentando la eficiencia del soporte técnico y mejorando la satisfacción del usuario y fomenté la colaboración fluida dentro del equipo utilizando la metodología Basecamp.',
							'Utilicé Ruby on Rails, Stimulus.js/Reflex y Turbo, metaprogramación para desarrollo rico en características, priorizando generadores, funcionalidad de búsqueda.',
							'Resolví conflictos y aseguré la calidad del código aumentando la cobertura de pruebas a través de pruebas RSpec integrales.',
							'Optimicé el código para rendimiento máximo y mantenibilidad y contribuí a la implementación del procesamiento de nómina y métodos de pago.'
						]
					},
					{
						title: 'Desarrollador Backend',
						company: 'Adler Social',
						period: '11/2020 - 12/2021',
						location: 'Tiempo Completo - Remoto',
						achievements: [
							'Utilicé el ecosistema AWS para diseñar soluciones escalables: Creé una arquitectura escalable con API Gateway, Lambda, EventBridge y DynamoDB para publicaciones programadas por clientes.',
							'Desarrollé e integré componentes React JS con Redux Toolkit y React DOM para mejorar la funcionalidad de marca y la experiencia del usuario.',
							'Utilicé metodologías Agile y Scrum para mejorar la velocidad de entrega del proyecto y la productividad del equipo.',
							'Diseño y desarrollo de UI y UX (Adobe XD) Desarrollo de aplicaciones (React Native) para plataformas IOS y Android.'
						]
					}
				]
			},
			education: {
				title: 'Educación',
				description: 'Formación académica',
				items: [
					{
						title: 'Desarrollo Full Stack',
						institution: 'Holberton School',
						period: '06/2019 – 04/2021'
					},
					{
						title: 'Técnico en Ventas de Productos y Servicios',
						institution: 'SENA',
						period: '01/2017 – 12/2018'
					}
				]
			},
			training: {
				title: 'Capacitación / Cursos',
				description: 'Capacitación profesional y certificaciones',
				items: [
					{
						name: 'AWS Certified Solutions Architect – Associate',
						institution: 'AWS',
						link: 'https://www.credly.com/badges/7ab605d5-72f6-4259-a66b-cca16423c89a/public_url'
					},
					{
						name: 'Especialización en Diseño UX de Google',
						institution: 'Coursera Google',
						link: 'https://coursera.org/share/66f862ea6766d3fba455f5dcd3db3590'
					}
				]
			},
			projects: {
				title: 'Proyectos',
				description: 'Proyectos notables y contribuciones',
				items: [
					{
						name: 'Clon de AirBnB',
						description:
							'La consola del clon de AirBnB es un intérprete de comandos para gestionar los objetos de AirBnB, que permite entender la manipulación de la información requerida y cómo se almacena en el programa.',
						link: 'https://github.com/ToqYang/AirBnB_clone_v4'
					},
					{
						name: 'Printf',
						description:
							'La función _printf es una implementación personalizada de la función printf estándar en C.',
						link: 'https://github.com/ToqYang/printf'
					},
					{
						name: 'Shell simple',
						description:
							'Shell Unix personalizado, inspirado en el shell de Ken Thompson de 1971, para reforzar conceptos de programación C y sistemas operativos.',
						link: 'https://github.com/ToqYang/simple_shell'
					},
					{
						name: 'Máquina Simpletron',
						description:
							'Desarrollé un simulador de Máquina Simpletron para ejecutar instrucciones de lenguaje máquina, demostrando fundamentos de arquitectura de computadoras.',
						link: 'https://github.com/ToqYang/Programming-C_CPP-DeitelbBook/tree/main/11-file-processing/simpletron-machine'
					}
				]
			}
		},
		buttons: {
			print: 'Imprimir CV',
			printTooltip: 'Imprimir CV'
		},
		labels: {
			repository: 'Repositorio',
			period: 'Período',
			location: 'Ubicación'
		}
	}
};

// Define valid language keys for type safety
type LanguageKey = keyof typeof cvConfig;

// Helper function to get config for specific language
export const getCvConfig = (language = 'EN') => {
	// Cast the language parameter to a valid language key if it exists in cvConfig
	const safeLanguage = language in cvConfig ? (language as LanguageKey) : ('EN' as LanguageKey);
	return cvConfig[safeLanguage];
};
