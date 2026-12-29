<script lang="ts">
	import type { HomeCapability, HomeInspectorLabels } from '$lib/config/homeConfig';

	export let skills: readonly HomeCapability[];
	export let labels: HomeInspectorLabels;

	let selected = 0;
	const moduleNumber = (number: number) => String(number).padStart(2, '0');

	function step(direction: -1 | 1) {
		selected = (selected + direction + skills.length) % skills.length;
	}
</script>

<div class="workbench-panels">
	<section aria-labelledby="capabilities-title">
		<div class="panel-bar">
			<h2 id="capabilities-title">
				<span class="material-symbols-outlined" aria-hidden="true">deployed_code</span>
				{labels.title}
			</h2>
			<span class="hint">{labels.select}</span>
		</div>
		<div class="modules">
			{#each skills as skill, index (skill.id)}
				<button
					type="button"
					class="module"
					aria-pressed={selected === index}
					aria-controls="capability-details"
					on:click={() => (selected = index)}
				>
					<span class="module-number">MOD {moduleNumber(index + 1)}</span>
					<strong>{skill.title}</strong>
					<span class="module-summary">{skill.summary}</span>
					<span class="signal" aria-hidden="true"></span>
				</button>
			{/each}
		</div>
	</section>

	<section aria-labelledby="inspector-title">
		<div class="panel-bar">
			<h2 id="inspector-title"><span class="indicator" aria-hidden="true"></span>INSPECTOR.LOG</h2>
			<span class="readout"
				>{labels.module} {moduleNumber(selected + 1)} / {moduleNumber(skills.length)}</span
			>
		</div>
		<div class="inspector">
			<div id="capability-details" aria-live="polite" aria-atomic="true">
				{#each skills as skill, index (skill.id)}
					<div class="detail" hidden={selected !== index}>
						<div class="active">
							<span class="label">{labels.active}</span>
							<h3>{skill.title}</h3>
						</div>
						<div>
							<span class="label">{labels.stack}</span>
							<p class="technologies">{skill.technologies}</p>
						</div>
						<div class="specification">
							<span class="label">{labels.specification}</span>
							<p>{skill.description}</p>
						</div>
					</div>
				{/each}
			</div>
			<div class="steps">
				<button type="button" aria-controls="capability-details" on:click={() => step(-1)}>
					<span class="material-symbols-outlined" aria-hidden="true">arrow_back</span
					>{labels.previous}
				</button>
				<button type="button" aria-controls="capability-details" on:click={() => step(1)}>
					{labels.next}<span class="material-symbols-outlined" aria-hidden="true"
						>arrow_forward</span
					>
				</button>
			</div>
		</div>
	</section>
</div>

<style>
	.workbench-panels {
		display: grid;
		gap: var(--section-gap, 20px);
		align-items: start;
	}

	section {
		min-width: 0;
		border: 2px solid var(--home-border);
		border-radius: 12px;
		background: var(--home-surface);
		box-shadow: 6px 6px #27272a;
	}

	.panel-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
		padding: 8px 14px;
		border-bottom: 2px solid var(--home-border);
		border-radius: 10px 10px 0 0;
		background: var(--home-chassis);
		font: 700 0.6875rem/1.5 var(--home-mono);
	}

	h2 {
		display: flex;
		align-items: center;
		gap: 8px;
		margin: 0;
		color: inherit;
		font: inherit;
	}

	.material-symbols-outlined {
		font-size: 1rem;
	}

	h2 .material-symbols-outlined,
	.readout {
		color: var(--home-accent);
	}

	.hint {
		color: var(--home-muted);
		font-weight: 400;
		text-align: right;
	}

	.modules {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px;
		padding: 14px;
	}

	.modules .module,
	.steps button {
		border: 2px solid var(--home-border);
		border-radius: 8px;
		background: var(--home-chassis);
		color: var(--home-ink);
		cursor: pointer;
	}

	.modules .module {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-content: start;
		gap: 4px;
		min-width: 0;
		padding: 12px;
		text-align: left;
		font: inherit;
	}

	.module strong,
	.module-summary {
		grid-column: 1 / -1;
	}

	.module strong {
		font-size: 0.8125rem;
	}

	.module-number,
	.module-summary,
	.label {
		color: var(--home-muted);
		font: 0.6875rem/1.5 var(--home-mono);
	}

	.module-number,
	.label {
		font-weight: 700;
	}

	.signal,
	.indicator {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--home-accent);
	}

	.signal {
		grid-area: 1 / 2;
		align-self: center;
		background: var(--home-border);
	}

	.module[aria-pressed='true'] {
		background: var(--home-accent-surface);
		box-shadow: 2px 2px #27272a;
	}

	.module[aria-pressed='true'] .module-number {
		color: var(--home-accent);
	}

	.module[aria-pressed='true'] .signal {
		background: var(--home-accent);
	}

	.module:hover,
	.steps button:hover {
		background: var(--home-orange-surface);
	}

	button:focus-visible {
		outline: 2px solid var(--home-accent);
		outline-offset: 2px;
	}

	.inspector {
		padding: 16px;
	}
	.detail:not([hidden]) {
		display: grid;
		gap: 12px;
	}

	@media screen and (prefers-reduced-motion: no-preference) {
		.detail:not([hidden]) {
			animation: reveal-capability 160ms ease-out;
		}
	}

	@keyframes reveal-capability {
		from {
			opacity: 0.75;
			transform: translateY(3px);
		}
	}

	.active {
		padding: 12px;
		border: 2px solid var(--home-border);
		border-radius: 8px;
		background: var(--home-accent-surface);
	}

	.label {
		text-transform: uppercase;
	}
	.active .label {
		color: var(--home-accent);
	}

	h3 {
		margin: 0;
		color: var(--home-ink);
		font-size: 1.25rem;
	}

	p {
		margin: 2px 0 0;
		color: var(--home-ink);
		font-size: 0.875rem;
	}

	.technologies {
		color: var(--home-orange);
		font: 700 0.75rem/1.5 var(--home-mono);
	}

	.specification,
	.steps {
		border-top: 1px solid var(--home-border);
		padding-top: 8px;
	}

	.steps {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px;
		margin-top: 12px;
	}

	.steps button {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 6px;
		min-height: 44px;
		padding: 6px;
		text-transform: uppercase;
		font: 700 0.75rem/1.5 var(--home-mono);
	}

	@media (min-width: 960px) {
		.workbench-panels {
			grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
		}
		.panel-bar {
			padding: 10px 16px;
			font-size: 0.75rem;
		}
		.modules {
			gap: 12px;
			padding: 16px;
		}
		.modules .module {
			padding: 14px;
		}
		.module strong {
			font-size: 0.875rem;
		}
		.module-number,
		.module-summary,
		.label {
			font-size: 0.75rem;
		}
		.inspector {
			padding: 20px;
		}
	}
</style>
