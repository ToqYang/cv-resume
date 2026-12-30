<script lang="ts">
	import { currentLanguage } from '$lib/stores/translations';

	const en = {
		title: 'Cover Letter',
		greeting: 'Dear Hiring Manager,',
		body: `I am a Senior Full-Stack Software Engineer with 5+ years of experience building scalable web, mobile, and AI-powered applications. Dual-certified as a Google Cloud Professional Cloud Architect and AWS Solutions Architect – Associate, I specialize in Ruby on Rails, Python, React/React Native, and cloud-native architectures across AWS and GCP—partnering closely with product and design to turn complex requirements into reliable, high-impact software.

Beyond using AI-assisted workflows (Cursor, Claude Code, GitHub Copilot) to accelerate delivery and code quality, I engineer production AI and cloud systems using Vertex AI, Gemini, AWS Bedrock, RAG, and serverless pipelines. Across recent roles, I have delivered measurable business and engineering outcomes:
AI & Cloud Delivery: Engineered AI-powered marketing recommendations using GCP, Vertex AI, Gemini, and AWS Lambda, while strengthening platform reliability with 524+ unit tests and E2E QA validation.
Scale & Integrations: Designed scalable database architectures and Material UI design tokens to enable 15+ partner integrations supporting 20,000+ monthly active users, and stabilized iOS/Android CI/CD pipelines to cut build failures by ~70%.
Workflow Automation & Adoption: Automated core benefits workflows with Rails metaprogramming and Stimulus/Reflex—cutting turnaround time from 3–5 days to ~1 hour—and integrated a virtual coin payment system adopted in 80%+ of platform transactions.
Security & Reliability: Remediated exposed secrets in source control to close security compliance gaps, refactored core payroll flows to reduce processing errors by ~40%, and raised RSpec test coverage above 85%.

I bring senior ownership, strong architectural fundamentals, and hands-on experience shipping both traditional full-stack platforms and modern LLM-powered products. I would welcome the opportunity to bring this skill set to your engineering team and help build reliable, high-impact software.
Thank you for your time and consideration.
Sincerely,
Santiago Toquica Yanguas`,
		buttons: { print: 'Print', download: 'Download PDF' }
	};

	const es = {
		title: 'Carta de presentación',
		greeting: 'Estimado/a responsable de selección:',
		body: `Soy ingeniero sénior full-stack con más de 5 años de experiencia desarrollando aplicaciones web, móviles y con IA a escala. Cuento con las certificaciones Google Cloud Professional Cloud Architect y AWS Solutions Architect – Associate. Trabajo con Ruby on Rails, Python, React/React Native y arquitecturas nativas de la nube en AWS y GCP, en colaboración con producto y diseño para convertir requisitos complejos en software fiable y de alto impacto.

Además de usar Cursor, Claude Code y GitHub Copilot para acelerar el desarrollo y mejorar la calidad del código, diseño y llevo a producción sistemas de IA y servicios en la nube con Vertex AI, Gemini, AWS Bedrock, RAG y flujos sin servidor. En mis puestos recientes he contribuido a estos resultados:
Entrega de IA y servicios en la nube: Desarrollé recomendaciones de marketing con GCP, Vertex AI, Gemini y AWS Lambda, y reforcé la fiabilidad de la plataforma con más de 524 pruebas unitarias y validación de extremo a extremo con QA.
Escala e integraciones: Diseñé arquitecturas de datos escalables y tokens de diseño de Material UI para habilitar más de 15 integraciones con socios y dar soporte a más de 20.000 usuarios activos mensuales. También estabilicé los flujos de CI/CD para iOS y Android, reduciendo los fallos de compilación en aproximadamente un 70 %.
Automatización y adopción: Automaticé la generación de beneficios con metaprogramación en Rails y Stimulus/Reflex, reduciendo el plazo de 3–5 días a aproximadamente 1 hora. También integré un sistema de pago con monedas virtuales utilizado en más del 80 % de las transacciones de la plataforma.
Seguridad y fiabilidad: Corregí la exposición de secretos en el control de versiones para cerrar brechas de cumplimiento, refactoricé flujos de nómina para reducir los errores de procesamiento en aproximadamente un 40 % y elevé la cobertura de RSpec por encima del 85 %.

Aporto experiencia liderando la entrega de software, fundamentos sólidos de arquitectura y experiencia práctica en plataformas full-stack y productos con modelos de lenguaje. Me gustaría contribuir a su equipo y ayudar a desarrollar software fiable y de alto impacto.
Gracias por su tiempo y consideración.
Atentamente,
Santiago Toquica Yanguas`,
		buttons: { print: 'Imprimir', download: 'Descargar PDF' }
	};

	function letterParts(body: string) {
		const parts: ({ kind: 'paragraph'; text: string } | { kind: 'bullets'; items: string[] })[] =
			[];
		for (const line of body.split('\n').map((value) => value.trim())) {
			if (line.startsWith('- ')) {
				const previous = parts[parts.length - 1];
				if (previous?.kind === 'bullets') {
					previous.items.push(line.slice(2));
				} else {
					parts.push({ kind: 'bullets', items: [line.slice(2)] });
				}
			} else {
				parts.push({ kind: 'paragraph', text: line });
			}
		}
		return parts;
	}

	$: t = $currentLanguage === 'ES' ? es : en;

	function handlePrint() {
		if (typeof window === 'undefined') return;
		const originalTitle = document.title;
		document.title = 'Cover_Letter_SantiagoToquicaYanguas';
		window.print();
		setTimeout(() => (document.title = originalTitle), 100);
	}
</script>

<svelte:head>
	<title>{t.title} - Santiago Toquica Yanguas</title>
	<meta name="description" content={t.title} />

	<!-- Open Graph -->
	<meta property="og:title" content={`${t.title} - Santiago Toquica Yanguas`} />
	<meta property="og:description" content={t.title} />
	<meta property="og:type" content="article" />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={`${t.title} - Santiago Toquica Yanguas`} />
	<meta name="twitter:description" content={t.title} />
</svelte:head>

<div class="cl-container">
	<article class="cl-content print-content">
		<h1 class="cl-title">{t.title}</h1>
		<p class="cl-paragraph">{t.greeting}</p>
		<div class="cl-body">
			{#each letterParts(t.body) as part, index (index)}
				{#if part.kind === 'bullets'}
					<ul class="cl-bullets">
						{#each part.items as item, index (index)}
							<li class="cl-list">{item}</li>
						{/each}
					</ul>
				{:else if part.text.length === 0}
					<br />
				{:else}
					<p class="cl-paragraph">{part.text}</p>
				{/if}
			{/each}
		</div>
	</article>

	<!-- Print Button -->
	<button
		type="button"
		class="print-button no-print"
		on:click={handlePrint}
		aria-label={t.buttons.print}
		title={t.buttons.print}
	>
		<span aria-hidden="true">🖨️</span>
	</button>
</div>

<style>
	.cl-container {
		min-height: 100vh;
		background-color: #f5f5f5;
		padding-bottom: 160px;
	}

	.cl-content {
		background: var(--background-primary);
		max-width: 900px;
		margin: var(--spacing-4) auto;
		padding: var(--spacing-6) var(--spacing-8);
		border-radius: var(--border-radius-xl);
		box-shadow: var(--shadow-lg);
	}

	.cl-title {
		text-align: center;
		margin-bottom: var(--spacing-4);
	}

	.cl-paragraph {
		line-height: 1.6;
		margin: 0 0 0.75rem 0;
	}
	.cl-bullets {
		margin: 0;
		padding: 0;
	}

	.cl-list {
		margin-left: 1.25rem;
		line-height: 1.6;
	}

	.print-button {
		position: fixed;
		bottom: 120px;
		right: 20px;
		width: 60px;
		height: 60px;
		border-radius: 50%;
		background-color: var(--primary-color);
		color: white;
		border: none;
		font-size: 24px;
		cursor: pointer;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
		transition: all 0.3s ease;
		z-index: 1000;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.print-button:hover {
		background-color: var(--primary-dark);
		transform: translateY(-2px);
	}
	.print-button:active {
		transform: translateY(0);
	}

	@media (max-width: 768px) {
		.cl-content {
			padding: var(--spacing-6);
		}
		.cl-container {
			padding-bottom: 200px;
		}
	}

	@media print {
		@page {
			margin: 0;
			size: A4;
		}

		:global(body),
		.cl-container,
		.cl-content {
			background-color: white !important;
			color: black !important;
			margin: 0;
			padding: 0 !important;
		}

		.cl-container {
			padding: 0 !important;
			height: 100%;
		}

		.cl-content {
			margin: 0 !important;
			padding: 2cm !important;
			box-shadow: none !important;
			border-radius: 0 !important;
			min-height: 29.7cm;
			width: 21cm;
			display: block;
			background-color: white !important;
		}

		.cl-title {
			color: black !important;
		}

		.cl-paragraph,
		.cl-list {
			color: black !important;
		}

		.print-button,
		.no-print,
		:global(.floating-nav) {
			display: none !important;
		}
	}
</style>
