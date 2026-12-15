# Стек Data Engineer: РФ и СНГ

**Фокус:** Senior Data Engineer / Data Platform Engineer.  
**Рынок:** РФ и СНГ, преимущественно open-source, on-premise, гибридные и российские облачные платформы.  
**AI-часть:** AI-ready данные, RAG-пайплайны и основы MLOps/LLMOps; без цели стать ML- или LLM-разработчиком.  
**Обновлено:** 16 декабря 2026.

## Как редактировать

Все позиции собраны в одной таблице. Чтобы изменить принадлежность к одной из трёх категорий, достаточно заменить значение в колонке **«Статус»** — переносить строку в другой раздел не нужно.

Допустимые статусы:

- **Уже знаю** — технология уже есть в текущем стеке; это не обязательно означает экспертный уровень.
- **Собираюсь учить** — предлагаемый приоритет развития.
- **Пока не актуально** — не удалять: это радар технологий, к которым можно вернуться под конкретный проект.

Приоритеты:

- **P1** — ядро целевого профиля: углубить или освоить на практическом уровне.
- **P2** — полезное дополнение: рабочие основы после ядра.
- **P3** — обзорное знание или изучение только при появлении потребности.

В колонке **«Мои заметки»** можно записывать уровень владения, рабочие проекты, ссылки на курсы, дату повторной оценки или причину смены статуса.

## Общий каталог

| Статус | Категория | Технология или тема | Приоритет | Целевой фокус | Мои заметки |
|---|---|---|---|---|---|
| Уже знаю | Языки | Python | P1 | Углублять production-навыки: типизация, тестирование, пакетирование, профилирование, конкурентность, сопровождаемый код | — |
| Уже знаю | Языки | SQL | P1 | Продвинутый SQL, оконные функции, планы запросов, оптимизация, транзакции, партиционирование, особенности MPP и OLAP | — |
| Уже знаю | Инженерные практики | Git | P1 | Ветвление, rebase, code review, теги и релизы; уверенная работа с GitLab или аналогом | — |
| Уже знаю | Инфраструктура | Docker и Docker Compose | P1 | Образы, слои, сети, volumes, secrets, healthcheck, воспроизводимые локальные стенды | — |
| Уже знаю | Оркестрация | Apache Airflow | P1 | Идемпотентные DAG, scheduling, backfill, retries, pools, sensors, executors, масштабирование и эксплуатация | — |
| Уже знаю | Batch и Big Data | Apache Spark / PySpark | P1 | Планы выполнения, Catalyst, shuffle, partitioning, skew, caching, memory, AQE, оптимизация и отладка | — |
| Уже знаю | Streaming | Spark Structured Streaming | P1 | Checkpoint, watermark, stateful operations, joins, recoverability, late data и сквозные гарантии доставки | — |
| Уже знаю | Streaming | Apache Kafka | P1 | Партиции, репликация, consumer groups, lag, retention, delivery semantics, безопасность и capacity planning | — |
| Уже знаю | DWH и СУБД | Greenplum | P1 | Distribution key, партиции, EXPLAIN, skew, resource management, PXF, загрузка, backup и restore | — |
| Уже знаю | Data Lake | S3-совместимые хранилища | P1 | Object storage semantics, структура префиксов, партиционирование, lifecycle, IAM, консистентность и стоимость | — |
| Уже знаю | Legacy Big Data | HDFS | P3 | Поддерживать существующие знания для legacy и гибридных систем; глубоко развивать только по проекту | — |
| Уже знаю | DWH и СУБД | NoSQL: общие принципы | P2 | Типы NoSQL, модели согласованности и критерии выбора; конкретные СУБД осваивать по задаче | — |
| Уже знаю | BI | Apache Superset | P2 | Поддерживать навык публикации витрин и self-service аналитики; не делать основным направлением | — |
| Уже знаю | BI | Power BI | P3 | Поддерживать текущий уровень; углубление только для рабочих задач | — |
| Уже знаю | BI | Power Query | P3 | Поддерживать текущий уровень; не инвестировать в глубокую специализацию | — |
| Уже знаю | BI | Power Pivot | P3 | Поддерживать текущий уровень; не инвестировать в глубокую специализацию | — |
| Уже знаю | BI | DAX | P3 | Поддерживать текущий уровень; глубокий DAX не является приоритетом целевого профиля | — |
| Уже знаю | Автоматизация | VBA | P3 | Только поддержка существующих решений; не развивать как отдельное направление | — |
| Собираюсь учить | Инфраструктура | Linux и Bash | P1 | Процессы, права, systemd, ресурсы, сети, логи, диагностика и автоматизация эксплуатационных задач | — |
| Собираюсь учить | Инфраструктура | Сети для Data Engineer | P2 | TCP/IP, DNS, HTTP, TLS, proxy, firewall, connectivity и диагностика распределённых систем | — |
| Собираюсь учить | Инженерные практики | Production Python: uv, Ruff, mypy, pytest | P1 | Зависимости, lock-файлы, lint, типы, unit-тесты, fixtures и единый качественный контур разработки | — |
| Собираюсь учить | Инженерные практики | Интеграционное тестирование и Testcontainers | P2 | Тесты с реальными БД, Kafka и S3; проверка миграций, коннекторов и контрактов данных | — |
| Собираюсь учить | Backend для платформы | FastAPI и Pydantic | P2 | Небольшие platform API, ingestion endpoints, интеграции, валидация схем и AI-data сервисы | — |
| Собираюсь учить | Контейнеры | Kubernetes | P1 | Deployments, StatefulSets, Jobs, ресурсы, probes, ConfigMaps, Secrets, PVC, RBAC и диагностика | — |
| Собираюсь учить | Контейнеры | Helm | P2 | Чарты, values, релизы и шаблонизация развёртывания data-сервисов | — |
| Собираюсь учить | CI/CD | GitLab CI/CD | P1 | Сборка, тесты, линтинг, артефакты, environments, approvals, деплой DAG и платформенных сервисов | — |
| Собираюсь учить | Infrastructure as Code | Terraform / OpenTofu | P2 | Состояние, модули, providers, создание облачной и платформенной инфраструктуры как кода | — |
| Собираюсь учить | Наблюдаемость | Prometheus и Grafana | P1 | Метрики, alerting, dashboards, SLO-сигналы, Kafka lag, Spark, Airflow и состояние пайплайнов | — |
| Собираюсь учить | Наблюдаемость | OpenTelemetry | P2 | Traces, metrics, context propagation и наблюдаемость распределённых и AI-пайплайнов | — |
| Собираюсь учить | Наблюдаемость | OpenSearch / ELK для логов | P2 | Централизованные логи, индексация, поиск, retention и расследование инцидентов | — |
| Собираюсь учить | DWH и СУБД | PostgreSQL | P1 | Индексы, планы, MVCC, транзакции, партиции, репликация, WAL, backup и практическая оптимизация | — |
| Собираюсь учить | DWH и СУБД | ClickHouse | P1 | MergeTree, ORDER BY, партиции, projections, materialized views, ReplacingMergeTree, Kafka engine и оптимизация | — |
| Собираюсь учить | Federated SQL | Trino | P1 | Distributed SQL, connectors, catalogs, pushdown, joins, память, отказоустойчивость и запросы к lakehouse | — |
| Собираюсь учить | NoSQL | Redis / Valkey | P2 | Кеширование, TTL, структуры данных, persistence и применение в платформенных и AI-сервисах | — |
| Собираюсь учить | Data Lake | MinIO | P1 | S3-compatible on-premise хранение, buckets, IAM, versioning, lifecycle и интеграция со Spark/Iceberg | — |
| Собираюсь учить | Форматы данных | Apache Parquet | P1 | Колоночное хранение, схема, compression, predicate pushdown, partitioning и размер файлов | — |
| Собираюсь учить | Форматы данных | Avro и Schema Registry | P1 | Схемы сообщений, совместимость, эволюция схем и сериализация событий Kafka | — |
| Собираюсь учить | Форматы данных | Protocol Buffers | P2 | Типизированные контракты, совместимость и применение в streaming/API | — |
| Собираюсь учить | Форматы данных | Apache Arrow | P2 | Колоночное представление в памяти, zero-copy и обмен данными между движками | — |
| Собираюсь учить | Lakehouse | Apache Iceberg | P1 | Таблицы и snapshots, schema/partition evolution, ACID, time travel, compaction, catalogs и maintenance | — |
| Собираюсь учить | Lakehouse | Iceberg Catalog: REST, Hive Metastore, Nessie | P2 | Выбор каталога, интеграция Spark/Flink/Trino и управление метаданными таблиц | — |
| Собираюсь учить | Streaming и CDC | Kafka Connect | P1 | Source/sink connectors, workers, converters, SMT, offsets, errors, DLQ и эксплуатация | — |
| Собираюсь учить | Streaming и CDC | Debezium | P1 | CDC из PostgreSQL и других БД, snapshots, WAL, offsets, schema changes и надёжная доставка | — |
| Собираюсь учить | Streaming и CDC | Архитектура CDC | P1 | Outbox/inbox, ordering, duplicates, deletes, replay, backfill, consistency и контроль полноты данных | — |
| Собираюсь учить | Streaming | Apache Flink | P1 | DataStream/Table API, event time, state, checkpoints, savepoints, windows и exactly-once | — |
| Собираюсь учить | Streaming | Event-driven architecture | P1 | Topic design, keys, ordering, DLQ, replay, schema evolution, idempotent consumers и backpressure | — |
| Собираюсь учить | Ingestion | Apache NiFi | P2 | FlowFile, processors, backpressure, provenance и типовые интеграции в корпоративных платформах | — |
| Собираюсь учить | ELT | dbt Core | P1 | Модели, sources, snapshots, incremental, tests, docs, exposures, macros и интеграция с оркестратором | — |
| Собираюсь учить | Ingestion | Airbyte | P2 | Стандартные коннекторы, incremental sync, schema changes, limits и кастомные источники | — |
| Собираюсь учить | Архитектура | Распределённые системы | P1 | Партиционирование, репликация, consistency, consensus basics, CAP, шардирование и failure modes | — |
| Собираюсь учить | Архитектура | System Design data-платформ | P1 | Требования, SLA/SLO, capacity, стоимость, отказоустойчивость, выбор компонентов и trade-offs | — |
| Собираюсь учить | Архитектура | Надёжный дизайн ETL/ELT | P1 | Идемпотентность, incremental load, watermarks, backfill, replay, atomicity, late arriving data и восстановление | — |
| Собираюсь учить | Моделирование данных | Dimensional Modeling / Kimball | P1 | Факты, измерения, grain, conformed dimensions, витрины и аналитические сценарии | — |
| Собираюсь учить | Моделирование данных | SCD и историзация | P1 | SCD 0/1/2, effective dating, snapshots, late dimensions и корректное восстановление состояния | — |
| Собираюсь учить | Моделирование данных | Data Vault 2.0 | P2 | Hub, Link, Satellite, PIT/Bridge и критерии, когда подход оправдан | — |
| Собираюсь учить | Архитектура | Lakehouse и Medallion Architecture | P1 | Raw/bronze, cleaned/silver, curated/gold, зонирование, data products и границы ответственности | — |
| Собираюсь учить | Data Contracts | Контракты и схемы данных | P1 | Владельцы, SLA, семантика полей, compatibility checks, versioning и защита downstream-потребителей | — |
| Собираюсь учить | Эксплуатация | SRE для data-платформ | P1 | SLI/SLO, error budget, incident response, postmortem, runbooks, DR, RTO/RPO и capacity planning | — |
| Собираюсь учить | Эксплуатация | FinOps и управление ресурсами | P2 | Стоимость хранения и вычислений, quotas, resource groups, compaction, retention и эффективность кластеров | — |
| Собираюсь учить | Data Quality | Great Expectations или Soda | P1 | Правила качества, freshness, volume, schema, distributions, alerts и запуск проверок в пайплайнах | — |
| Собираюсь учить | Data Quality | dbt tests и собственные SQL-проверки | P1 | Уникальность, not null, accepted values, relationships, reconciliation и бизнес-инварианты | — |
| Собираюсь учить | Metadata и Governance | DataHub или OpenMetadata | P1 | Каталог, ownership, glossary, lineage, discovery, классификация и интеграция с платформой | — |
| Собираюсь учить | Metadata и Governance | OpenLineage и Marquez | P2 | Стандарт lineage, события запусков, зависимости datasets/jobs и impact analysis | — |
| Собираюсь учить | Безопасность | IAM, RBAC и защита данных | P1 | Минимальные привилегии, row/column access, masking, audit, PII, 152-ФЗ и безопасная выдача данных | — |
| Собираюсь учить | Безопасность | Kerberos и Apache Ranger | P2 | Аутентификация и авторизация в Hadoop/on-premise экосистеме, политики и аудит | — |
| Собираюсь учить | Безопасность | Keycloak | P2 | SSO, OIDC/OAuth2, роли и централизованный доступ к платформенным сервисам | — |
| Собираюсь учить | Безопасность | HashiCorp Vault / Yandex Lockbox | P2 | Хранение и ротация секретов, доступ workloads и устранение секретов из кода и DAG | — |
| Собираюсь учить | Облака РФ/СНГ | Yandex Cloud: data-стек | P1 | Object Storage, Data Proc, Managed Kafka/ClickHouse/PostgreSQL, Data Transfer, Data Streams, Lockbox и мониторинг | — |
| Собираюсь учить | Облака РФ/СНГ | VK Cloud: data-стек | P2 | S3, Kubernetes, managed БД и Big Data сервисы; сравнение с on-premise и Yandex Cloud | — |
| Собираюсь учить | Платформы РФ/СНГ | Arenadata EDP | P2 | ADB/Greengage, ADQM/ClickHouse, ADS/Kafka/NiFi, Hyperwave/Spark/Trino и Catalog: роль компонентов и интеграции | — |
| Собираюсь учить | AI-ready данные | Embeddings и векторный поиск | P1 | Embeddings, similarity, cosine/dot product, HNSW basics, metadata filters, hybrid search и reranking | — |
| Собираюсь учить | AI-ready данные | pgvector | P1 | Хранение embeddings в PostgreSQL, индексы, фильтры, hybrid search, обновление и удаление документов | — |
| Собираюсь учить | AI-ready данные | Qdrant | P2 | Отдельная векторная БД: collections, payloads, filtering, snapshots, масштабирование и интеграция с RAG | — |
| Собираюсь учить | AI-ready данные | RAG data pipelines | P1 | Ingestion, parsing, chunking, metadata, embeddings, incremental refresh, deduplication, deletion и versioning | — |
| Собираюсь учить | AI-ready данные | Docling / Tesseract / PaddleOCR | P2 | Извлечение текста и структуры из PDF, таблиц и сканов; оценка качества перед индексацией | — |
| Собираюсь учить | AI-ready данные | LangChain или LlamaIndex | P2 | Базовая интеграция retrieval-пайплайна с LLM; не подменять понимание данных возможностями фреймворка | — |
| Собираюсь учить | AI-ready данные | LLM API и open-weight модели | P2 | OpenAI-compatible API, embeddings, structured output, rate limits, timeouts, retries, стоимость и секреты | — |
| Собираюсь учить | AI Security | Безопасность RAG и AI-данных | P1 | ACL-aware retrieval, PII, masking, data leakage, prompt injection, poisoning и аудит источников | — |
| Собираюсь учить | LLMOps | Оценка RAG: Ragas или DeepEval | P2 | Тестовые наборы, retrieval metrics, groundedness, regression tests и участие оценок в CI | — |
| Собираюсь учить | LLMOps | Langfuse | P2 | Self-hosted tracing, datasets, evaluations, стоимость/задержка и анализ качества LLM-приложений | — |
| Собираюсь учить | MLOps | MLflow | P1 | Experiments, artifacts, model registry, dataset tracking; основы GenAI tracing и evaluation | — |
| Собираюсь учить | MLOps | DVC | P2 | Версионирование данных и моделей, воспроизводимость экспериментов и интеграция с Git/S3 | — |
| Собираюсь учить | MLOps | Evidently | P2 | Data drift, quality reports, monitoring и сигналы деградации данных/моделей | — |
| Собираюсь учить | MLOps | Feature pipelines: основы | P2 | Offline/online features, point-in-time correctness, training-serving skew и переиспользование признаков | — |
| Собираюсь учить | MLOps | Model lifecycle: основы | P2 | Batch/online inference, versioning, canary, rollback, мониторинг и границы ответственности DE и ML-команд | — |
| Собираюсь учить | AI-интеграции | Model Context Protocol (MCP) | P2 | Понимание tools/resources, подключение data/AI-инструментов, авторизация и границы доступа | — |
| Собираюсь учить | AI-assisted Engineering | AI-ассистенты для кода, SQL и ревью | P2 | Kimi Code или аналоги: контекст, AGENTS.md, генерация тестов, ревью, проверка результата и безопасность кода | — |
| Пока не актуально | Языки | Scala | P3 | Полезен для Spark/Flink и чтения JVM-кода; изучать при реальной потребности проекта | — |
| Пока не актуально | Языки | Java | P3 | Нужен для глубокой разработки под Flink/Kafka; не требуется как следующий основной язык | — |
| Пока не актуально | Языки | Go / Rust | P3 | Платформенные и высокопроизводительные сервисы; не входят в ближайшее ядро профиля | — |
| Пока не актуально | Legacy Big Data | MapReduce | P3 | Понимать исторический контекст; новые задачи на нём не проектировать | — |
| Пока не актуально | Legacy Big Data | YARN | P3 | Поддержка существующих Hadoop-кластеров; углубление только по проекту | — |
| Пока не актуально | Legacy Big Data | Apache Hive | P3 | Legacy SQL и Hive Metastore; осваивать по мере миграции или поддержки существующего стека | — |
| Пока не актуально | Legacy Big Data | Apache Sqoop | P3 | Legacy ingestion; для новых решений рассматривать CDC, Connect или современные ingestion-инструменты | — |
| Пока не актуально | Legacy Big Data | Apache Oozie | P3 | Legacy orchestration; важен главным образом при сопровождении старых Hadoop-процессов | — |
| Пока не актуально | Legacy Big Data | Apache Ambari | P3 | Администрирование старых Hadoop-кластеров; не является приоритетом Data Platform развития | — |
| Пока не актуально | Форматы данных | ORC | P3 | Встречается в Hadoop/Hive; сначала Parquet, затем ORC при необходимости совместимости | — |
| Пока не актуально | Lakehouse | Delta Lake | P3 | Важен в экосистеме Databricks; при текущем рынке и фокусе сначала Iceberg | — |
| Пока не актуально | Lakehouse | Apache Hudi | P3 | Альтернативный table format; вернуться при проектных требованиях или существующем контуре | — |
| Пока не актуально | Federated SQL | Presto | P3 | Для новых задач рассматривать Trino; Presto изучать при поддержке существующих инсталляций | — |
| Пока не актуально | Streaming | Kafka Streams / ksqlDB | P3 | Полезны для JVM- и Kafka-centric решений; при текущем стеке приоритет за Spark Streaming и Flink | — |
| Пока не актуально | Streaming | Apache Pulsar / Redpanda | P3 | Альтернативные event-платформы; осваивать только при выборе или поддержке соответствующей платформы | — |
| Пока не актуально | Messaging | RabbitMQ | P3 | Прикладная очередь сообщений, а не ближайший приоритет для data platform; полезен в интеграциях | — |
| Пока не актуально | NoSQL | Cassandra / ScyllaDB / HBase | P3 | Широкие distributed NoSQL-темы; выбирать по конкретной нагрузке, а не для общего развития | — |
| Пока не актуально | NoSQL | MongoDB / Couchbase | P3 | Документные БД как источники и платформенные хранилища; рабочее изучение по проекту | — |
| Пока не актуально | СУБД РФ/СНГ | Tarantool / Picodata | P3 | Нишевые высоконагруженные решения; держать на радаре локального рынка | — |
| Пока не актуально | Real-time OLAP | Apache Druid / Apache Pinot | P3 | Специализированная real-time аналитика; сначала ClickHouse, затем эти системы по требованиям | — |
| Пока не актуально | Платформы РФ/СНГ | YTsaurus | P3 | Мощная, но специфичная экосистема; изучать при работе с соответствующей платформой | — |
| Пока не актуально | Международные облака | AWS / Azure / GCP | P3 | Не приоритет для выбранного рынка; базовые концепции облаков переносимы между провайдерами | — |
| Пока не актуально | Cloud DWH | Snowflake / BigQuery / Redshift | P3 | Встречаются в международных и отдельных локальных проектах; не распределять на них ближайшее время | — |
| Пока не актуально | Managed Lakehouse | Databricks | P3 | Полезен для международного рынка и Delta/Spark; при текущем фокусе достаточно понимания концепций | — |
| Пока не актуально | Оркестрация | Dagster / Prefect | P3 | Альтернативы Airflow; не изучать параллельно без проектной причины | — |
| Пока не актуально | Ingestion | Meltano | P3 | Альтернативный ingestion/ELT-подход; приоритет за Airbyte, Kafka Connect и Debezium | — |
| Пока не актуально | Enterprise ETL | Informatica / DataStage / Talend / Pentaho | P3 | Встречаются в крупных корпоративных ландшафтах; изучать конкретный продукт под проект | — |
| Пока не актуально | Архитектура | Data Mesh / Data Fabric | P3 | Понимать идеи и ограничения, но сначала архитектура, governance, контракты и надёжность платформы | — |
| Пока не актуально | BI | Yandex DataLens / Visiology | P3 | BI-инструменты локального рынка; осваивать при интеграции витрин, не как основной DE-фокус | — |
| Пока не актуально | ML | PyTorch / TensorFlow / классический ML | P3 | Не требуются для выбранной AI-ready глубины; достаточно понимания жизненного цикла моделей | — |
| Пока не актуально | MLOps | Feast и feature stores | P3 | Вернуться при реальных online feature-требованиях; сначала feature pipeline fundamentals | — |
| Пока не актуально | MLOps | Kubeflow | P3 | Тяжёлая ML-платформа на Kubernetes; не приоритет без зрелой ML-команды и задач | — |
| Пока не актуально | Model Serving | KServe / Seldon / BentoML | P3 | Специализация ML Platform Engineer; сейчас достаточно принципов deployment и monitoring | — |
| Пока не актуально | LLM Inference | vLLM / Ollama / SGLang | P3 | Полезны для локального inference, но не являются ядром AI-ready Data Engineering | — |
| Пока не актуально | AI Infrastructure | CUDA / TensorRT / GPU-кластеры | P3 | Отдельная инфраструктурная специализация; обзорно понимать ограничения и стоимость | — |
| Пока не актуально | Agentic AI | LangGraph / CrewAI / AutoGen | P3 | Фреймворки агентов не заменяют data platform и RAG fundamentals; изучать после появления задачи | — |
| Пока не актуально | Векторные БД | Milvus / Weaviate / Pinecone | P3 | Альтернативы pgvector и Qdrant; не распыляться на несколько векторных систем одновременно | — |
| Пока не актуально | AI Engineering | Fine-tuning / RLHF | P3 | Не входит в выбранный профиль; важнее качество, доступность и governance данных | — |
| Пока не актуально | AI Engineering | Prompt Engineering как отдельная специальность | P3 | Базовой грамотности достаточно; отдельным направлением развития не делать | — |

## Как пересматривать каталог

- Раз в квартал проверять статусы и приоритеты, не удаляя технологии из радара.
- Для **P1** фиксировать доказательство практического навыка: проект, оптимизация, разбор инцидента или архитектурное решение.
- Если технология появилась в рабочем проекте, менять статус и приоритет независимо от первоначальной рекомендации.
- Не осваивать одновременно несколько взаимозаменяемых инструментов: Iceberg вместо трёх table formats, Qdrant или pgvector вместо всех векторных БД, Airflow как основной оркестратор.

## Ориентиры для обновления

Приоритеты скорректированы по публикациям вакансий 2026 года и документации платформ. Эти ссылки удобно использовать при следующей ревизии каталога:

- [Senior Data Engineer / Data Platform, Uzum Technologies](https://hh.ru/vacancy/134521162) — PySpark, Airflow, ClickHouse, Trino, Kafka Connect, Debezium, Kubernetes, Iceberg и dbt.
- [Data Engineer: S3, Spark, Greenplum, ClickHouse, Kafka, Trino и Iceberg](https://hh.ru/vacancy/133103385).
- [Senior Data Engineer, getmatch](https://hh.ru/vacancy/140028223) — SQL, Python, batch/streaming, dbt, Kafka, Spark или Flink.
- [Сервисы Yandex Cloud](https://yandex.cloud/ru/services) — актуальный перечень управляемых data-сервисов.
- [Arenadata Education](https://arenadata.tech/ru/education) — текущая продуктовая и технологическая карта Arenadata.
- [Apache Iceberg: Kafka Connect](https://iceberg.apache.org/docs/nightly/kafka-connect/) — интеграция Kafka Connect, Debezium, S3 и Iceberg.
- [MLflow for Agents and LLMs](https://mlflow.org/docs/latest/genai/) — актуальные возможности GenAI tracing и evaluation.
- [Langfuse: LLM Observability](https://langfuse.com/docs/observability/get-started) и [Evaluation](https://langfuse.com/docs/evaluation/overview).
