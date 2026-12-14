/**
 * Tracks (trilhas) shown on the home grid and as the kicker on each note's cover.
 * Order here is the reading order. The sidebar has its own list in astro.config.mjs.
 */
export const TRACKS: { dir: string; pt: [string, string]; en: [string, string] }[] = [
	{ dir: 'foundations', pt: ['Fundamentos', 'Rede, armazenamento e concorrência: o chão de tudo.'], en: ['Foundations', 'Networking, storage and concurrency: the ground floor.'] },
	{ dir: 'algorithms', pt: ['Algoritmos e estruturas de dados', 'Padrões de entrevista em C# moderno, com as coleções do .NET.'], en: ['Algorithms & data structures', 'Interview patterns in modern C#, using the .NET collections.'] },
	{ dir: 'data', pt: ['Dados', 'Consistência, replicação, particionamento, cache e IDs.'], en: ['Data', 'Consistency, replication, partitioning, caching and IDs.'] },
	{ dir: 'communication', pt: ['Comunicação', 'APIs síncronas, filas, padrões de mensageria e streaming.'], en: ['Communication', 'Synchronous APIs, queues, messaging patterns and streaming.'] },
	{ dir: 'protocols', pt: ['Protocolos', 'HTTP/2 e gRPC, QUIC e HTTP/3, MQTT e AMQP por dentro.'], en: ['Protocols', 'HTTP/2 and gRPC, QUIC and HTTP/3, MQTT and AMQP under the hood.'] },
	{ dir: 'integration', pt: ['Padrões de integração', 'Canais, roteamento, transformação, composição de fluxos e operação da mensageria.'], en: ['Integration patterns', 'Channels, routing, transformation, flow composition and messaging operations.'] },
	{ dir: 'architecture', pt: ['Arquitetura e borda', 'Serviços, balanceadores, gateways, BFF, malha e migração.'], en: ['Architecture & edge', 'Services, load balancers, gateways, BFF, mesh and migration.'] },
	{ dir: 'app-architecture', pt: ['Estilos de arquitetura', 'Clean, hexagonal, vertical slice, pipes and filters, batch, workers e CLI.'], en: ['Architecture styles', 'Clean, hexagonal, vertical slice, pipes and filters, batch, workers and CLI.'] },
	{ dir: 'distributed-patterns', pt: ['Padrões distribuídos', 'CQRS, Saga, Event Sourcing, inbox e consenso.'], en: ['Distributed patterns', 'CQRS, Saga, Event Sourcing, inbox and consensus.'] },
	{ dir: 'data-advanced', pt: ['Dados avançados', 'CDC, analítico, escolha de banco, transações distribuídas, relógios lógicos e CRDTs.'], en: ['Advanced data', 'CDC, analytics, choosing a database, distributed transactions, logical clocks and CRDTs.'] },
	{ dir: 'databases', pt: ['Bancos por dentro', 'Como os motores gravam, versionam e consultam dados, e quando escolher PostgreSQL, MongoDB, ScyllaDB, DuckDB ou ClickHouse.'], en: ['Database internals', 'How engines write, version and query data, and when to choose PostgreSQL, MongoDB, ScyllaDB, DuckDB or ClickHouse.'] },
	{ dir: 'data-architecture', pt: ['Arquitetura de dados', 'Warehouse, lakehouse, streams, pipelines, data mesh e contratos de dados.'], en: ['Data architecture', 'Warehouse, lakehouse, streams, pipelines, data mesh and data contracts.'] },
	{ dir: 'reliability', pt: ['Confiabilidade', 'Resiliência, isolamento, latência de cauda, observabilidade e DR.'], en: ['Reliability', 'Resilience, isolation, tail latency, observability and DR.'] },
	{ dir: 'security', pt: ['Segurança', 'Identidade, segredos, limites de abuso, multi-tenancy e privacidade.'], en: ['Security', 'Identity, secrets, abuse limits, multi-tenancy and privacy.'] },
	{ dir: 'performance', pt: ['Performance e capacidade', 'Escala, teoria das filas e testes de carga.'], en: ['Performance & capacity', 'Scaling, queueing theory and load testing.'] },
	{ dir: 'delivery', pt: ['Entrega', 'CI/CD, estratégias de deploy, testes de contrato e métricas DORA.'], en: ['Delivery', 'CI/CD, deployment strategies, contract testing and DORA metrics.'] },
	{ dir: 'operations', pt: ['Operações', 'Responder a incidentes, aprender com postmortems, provar a resiliência com caos e operar com SLOs, plantão e runbooks.'], en: ['Operations', 'Responding to incidents, learning from postmortems, proving resilience with chaos and running on SLOs, on-call and runbooks.'] },
	{ dir: 'infrastructure', pt: ['Infraestrutura por dentro', 'O que acontece abaixo do serviço: modelos de I/O, containers, loops de reconciliação e eBPF.'], en: ['Infrastructure internals', 'What happens beneath the service: I/O models, containers, reconciliation loops and eBPF.'] },
	{ dir: 'architecture-practice', pt: ['Prática de arquitetura', 'Decidir, documentar e evoluir: ADRs, C4, atributos de qualidade, trade-offs e dívida técnica.'], en: ['Architecture practice', 'Deciding, documenting and evolving: ADRs, C4, quality attributes, trade-offs and technical debt.'] },
	{ dir: 'domains-teams', pt: ['Domínios e times', 'Limites de negócio, software e times: DDD estratégico, Event Storming, Team Topologies e Wardley Maps.'], en: ['Domains & teams', 'Business, software and team boundaries: strategic DDD, Event Storming, Team Topologies and Wardley Maps.'] },
	{ dir: 'craft', pt: ['Engenharia e cultura', 'Qualidade, decisões e o ofício de construir sistemas.'], en: ['Engineering craft', 'Quality, decisions and the craft of building systems.'] },
	{ dir: 'ai', pt: ['IA e LLMs', 'Padrões de prompt, RAG, agentes e LLMs em produção.'], en: ['AI & LLMs', 'Prompt patterns, RAG, agents and LLMs in production.'] },
	{ dir: 'open-specs', pt: ['Especificações abertas', 'Padrões da indústria para eventos, APIs, telemetria, esquemas e erros.'], en: ['Open specifications', 'Industry standards for events, APIs, telemetry, schemas and errors.'] },
	{ dir: 'decisions', pt: ['Guias de decisão', 'Árvores de decisão que cruzam as trilhas: comunicação, consistência, cache, transações e falhas.'], en: ['Decision guides', 'Decision trees that cut across tracks: communication, consistency, caching, transactions and failures.'] },
	{ dir: 'exercises', pt: ['Exercícios', 'Problemas com resposta comentada para praticar contas, dados, mensageria, confiabilidade e arquitetura.'], en: ['Exercises', 'Problems with worked answers to practice math, data, messaging, reliability and architecture.'] },
	{ dir: 'case-studies', pt: ['Estudos de caso', 'Problemas completos de design, dos requisitos à arquitetura e aos gargalos.'], en: ['Case studies', 'Complete design problems, from requirements to architecture and bottlenecks.'] },
	{ dir: 'toolbox', pt: ['Ferramentas', 'Estimativas, calculadoras, cheat sheets e glossário.'], en: ['Toolbox', 'Estimates, calculators, cheat sheets and glossary.'] },
];

/** Track of a note id such as "en/data/cdc" or "data/cdc". */
export function trackOf(id: string) {
	const dir = id.replace(/^en\//, '').split('/')[0];
	return TRACKS.find((t) => t.dir === dir);
}
