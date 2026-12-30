// Type definitions
interface SystemDesignConfig {
	hero: {
		title: string;
		subtitle: string;
		description: string;
	};
	expertise: {
		title: string;
		description: string;
		architecture: {
			title: string;
			description: string;
			skills: string[];
		};
		performance: {
			title: string;
			description: string;
			skills: string[];
		};
		reliability: {
			title: string;
			description: string;
			skills: string[];
		};
	};
	process: {
		title: string;
		description: string;
		requirements: {
			title: string;
			description: string;
		};
		design: {
			title: string;
			description: string;
		};
	};
	projects: {
		title: string;
		description: string;
		ecommerce: {
			title: string;
			description: string;
			tech: string[];
		};
		chat: {
			title: string;
			description: string;
			tech: string[];
		};
		cdn: {
			title: string;
			description: string;
			tech: string[];
		};
	};
	buttons: {
		contact: string;
		portfolio: string;
	};
}

// System Design page configuration with multilingual support
export const systemDesignConfig: Record<string, SystemDesignConfig> = {
	EN: {
		hero: {
			title: 'System Design',
			subtitle: 'Scalable Architecture Solutions',
			description:
				'I design and deliver web, mobile, and AI systems on AWS and Google Cloud, from API and data design through production.'
		},
		expertise: {
			title: 'Areas of Expertise',
			description:
				'Comprehensive system design experience across multiple domains and technologies.',
			architecture: {
				title: 'Architecture & Integration',
				description:
					'I design APIs and data models that make it easier to onboard partners and evolve features. At HANU FIT, this work helped support 15+ partner integrations and 20,000+ monthly active users.',
				skills: ['API Design', 'Data Modeling', 'Modular Monoliths', 'Event-Driven Systems']
			},
			performance: {
				title: 'Performance Optimization',
				description:
					'I optimize the parts users and teams wait for. At Symplifica, a Rails benefits generation pipeline reduced turnaround from 3–5 days to about 1 hour.',
				skills: ['Query & Join Optimization', 'Workflow Automation', 'Performance Measurement']
			},
			reliability: {
				title: 'Reliability & Security',
				description:
					'I strengthen release quality with test coverage and safer source control. At Ansira, I helped improve reliability with 524+ unit tests and end-to-end QA validation.',
				skills: ['Unit & End-to-End Testing', 'CI/CD', 'Secrets Management']
			}
		},
		process: {
			title: 'Design Process',
			description: 'Systematic approach to designing scalable solutions.',
			requirements: {
				title: 'Requirements Analysis',
				description:
					'Deep dive into functional and non-functional requirements, understanding user needs, scalability requirements, and performance constraints.'
			},
			design: {
				title: 'High-Level Design',
				description:
					'Creating system architecture diagrams, defining components, and establishing communication patterns between services.'
			}
		},
		projects: {
			title: 'Featured Projects',
			description: 'Real-world system design implementations.',
			ecommerce: {
				title: 'E-commerce Platform',
				description:
					'Designed a scalable e-commerce system handling 1M+ daily users with real-time inventory management, payment processing, and recommendation engines.',
				tech: ['Microservices', 'Redis', 'PostgreSQL', 'Kafka']
			},
			chat: {
				title: 'Real-time Chat System',
				description:
					'Built a real-time messaging platform supporting 100K+ concurrent users with WebSocket connections, message persistence, and push notifications.',
				tech: ['WebSockets', 'MongoDB', 'Redis', 'Node.js']
			},
			cdn: {
				title: 'Content Delivery Network',
				description:
					'Designed a CDN system for global content distribution with edge caching, load balancing, and intelligent routing for optimal performance.',
				tech: ['Edge Computing', 'Load Balancing', 'Caching', 'AWS']
			}
		},
		buttons: {
			contact: 'Get in Touch',
			portfolio: 'View Portfolio'
		}
	},
	ES: {
		hero: {
			title: 'Diseño de Sistemas',
			subtitle: 'Soluciones de Arquitectura Escalable',
			description:
				'Diseño y llevo a producción sistemas web, móviles y de IA en AWS y Google Cloud, desde el diseño de APIs y datos hasta el despliegue.'
		},
		expertise: {
			title: 'Áreas de Experiencia',
			description:
				'Experiencia integral en diseño de sistemas en múltiples dominios y tecnologías.',
			architecture: {
				title: 'Arquitectura e Integración',
				description:
					'Diseño APIs y modelos de datos para facilitar la incorporación de socios y la evolución del producto. En HANU FIT, este trabajo ayudó a respaldar más de 15 integraciones y a atender a más de 20.000 usuarios activos mensuales.',
				skills: [
					'Diseño de APIs',
					'Modelado de Datos',
					'Monolitos Modulares',
					'Sistemas Orientados a Eventos'
				]
			},
			performance: {
				title: 'Optimización de Rendimiento',
				description:
					'Optimizo los procesos que generan esperas para usuarios y equipos. En Symplifica, un flujo de generación de beneficios en Rails redujo el plazo de 3–5 días a aproximadamente 1 hora.',
				skills: [
					'Optimización de Consultas y Joins',
					'Automatización de Flujos',
					'Medición de Rendimiento'
				]
			},
			reliability: {
				title: 'Fiabilidad y Seguridad',
				description:
					'Mejoro la calidad de las entregas con pruebas y prácticas más seguras de control de versiones. En Ansira, contribuí a mejorar la fiabilidad con más de 524 pruebas unitarias y validación de extremo a extremo con QA.',
				skills: ['Pruebas Unitarias y de Extremo a Extremo', 'CI/CD', 'Gestión de Secretos']
			}
		},
		process: {
			title: 'Proceso de Diseño',
			description: 'Enfoque sistemático para diseñar soluciones escalables.',
			requirements: {
				title: 'Análisis de Requisitos',
				description:
					'Análisis profundo de requisitos funcionales y no funcionales, entendiendo las necesidades del usuario, requisitos de escalabilidad y restricciones de rendimiento.'
			},
			design: {
				title: 'Diseño de Alto Nivel',
				description:
					'Creando diagramas de arquitectura del sistema, definiendo componentes y estableciendo patrones de comunicación entre servicios.'
			}
		},
		projects: {
			title: 'Proyectos Destacados',
			description: 'Implementaciones reales de diseño de sistemas.',
			ecommerce: {
				title: 'Plataforma de E-commerce',
				description:
					'Diseñé un sistema de e-commerce escalable que maneja más de 1M de usuarios diarios con gestión de inventario en tiempo real, procesamiento de pagos y motores de recomendación.',
				tech: ['Microservicios', 'Redis', 'PostgreSQL', 'Kafka']
			},
			chat: {
				title: 'Sistema de Chat en Tiempo Real',
				description:
					'Construí una plataforma de mensajería en tiempo real que soporta más de 100K usuarios concurrentes con conexiones WebSocket, persistencia de mensajes y notificaciones push.',
				tech: ['WebSockets', 'MongoDB', 'Redis', 'Node.js']
			},
			cdn: {
				title: 'Red de Distribución de Contenido',
				description:
					'Diseñé un sistema CDN para distribución global de contenido con caché en el edge, balanceo de carga y enrutamiento inteligente para rendimiento óptimo.',
				tech: ['Edge Computing', 'Balanceo de Carga', 'Caché', 'AWS']
			}
		},
		buttons: {
			contact: 'Ponte en Contacto',
			portfolio: 'Ver Portafolio'
		}
	}
};

// Helper function to get config for specific language
export const getSystemDesignConfig = (language = 'EN') => {
	return systemDesignConfig[language] || systemDesignConfig['EN'];
};
