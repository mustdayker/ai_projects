const repo = 'https://github.com/mustdayker/data_portfolio/blob/main/projects';

const archiveGroups = [
  {
    title: 'Data Engineer',
    items: [
      ['DWH и пайплайн в Metabase', 'PostgreSQL · Vertica · Airflow', 'practicum_de/pdf/s_10_final_project.pdf', 'PDF']
    ]
  },
  {
    title: 'Анализ данных',
    items: [
      ['Музыка больших городов', 'pandas', 'practicum_ds/ipynb/s_01_project_music_big_city.ipynb', 'Notebook'],
      ['Надёжность заёмщиков', 'pandas', 'practicum_ds/ipynb/s_02_project_investigation_of_the_reliability.ipynb', 'Notebook'],
      ['Рынок недвижимости', 'pandas · matplotlib', 'practicum_ds/ipynb/s_03_project_research_sale_house.ipynb', 'Notebook'],
      ['Перспективный телеком-тариф', 'scipy · numpy', 'practicum_ds/ipynb/s_04_project_tariff_telecom.ipynb', 'Notebook'],
      ['Факторы успешности игр', 'scipy · matplotlib', 'practicum_ds/ipynb/s_05_combined-project_games.ipynb', 'Notebook']
    ]
  },
  {
    title: 'Машинное обучение',
    items: [
      ['Рекомендация тарифов', 'scikit-learn', 'practicum_ds/ipynb/s_06_project_recommend_tariffs.ipynb', 'Notebook'],
      ['Прогноз оттока клиентов', 'scikit-learn', 'practicum_ds/ipynb/s_07_project_customer_outflow.ipynb', 'Notebook'],
      ['Выбор локации для скважины', 'Bootstrap · регрессия', 'practicum_ds/ipynb/s_08_project_location_for_the_well.ipynb', 'Notebook'],
      ['Восстановление золота из руды', 'регрессия · метрики', 'practicum_ds/ipynb/s_09_combined_project_gold.ipynb', 'Notebook'],
      ['Защита персональных данных', 'линейная алгебра', 'practicum_ds/ipynb/s_10_project_protection_of_personal_data.ipynb', 'Notebook'],
      ['Стоимость автомобилей', 'LightGBM · XGBoost', 'practicum_ds/ipynb/s_11_project_cost_of_the_car.ipynb', 'Notebook'],
      ['Прогноз заказов такси', 'временные ряды', 'practicum_ds/ipynb/s_12_project_taxi_orders.ipynb', 'Notebook'],
      ['Токсичные комментарии', 'NLP · TF-IDF', 'practicum_ds/ipynb/s_13_project_toxic_comments.ipynb', 'Notebook'],
      ['Венчурные фонды', 'SQL', 'practicum_ds/pdf/s_14_project_sql.pdf', 'PDF'],
      ['Возраст покупателей по фото', 'TensorFlow · Keras', 'practicum_ds/ipynb/s_15_project_age_of_buyers.ipynb', 'Notebook']
    ]
  }
];

document.querySelectorAll('[data-archive]').forEach((container) => {
  archiveGroups.forEach((group, index) => {
    const details = document.createElement('details');
    if (index === 0 && container.dataset.openFirst === 'true') details.open = true;
    const summary = document.createElement('summary');
    const count = group.items.length;
    summary.innerHTML = `<span>${group.title}</span><span class="sr-only">, проектов: ${count}</span>`;
    const grid = document.createElement('div');
    grid.className = 'archive__grid';
    group.items.forEach(([title, stack, path, type]) => {
      const item = document.createElement('div');
      item.className = 'archive__item';
      const link = document.createElement('a');
      link.href = `${repo}/${path}`;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.textContent = title;
      const meta = document.createElement('span');
      meta.textContent = `${type} · ${stack}`;
      item.append(link, meta);
      grid.append(item);
    });
    details.append(summary, grid);
    container.append(details);
  });
});

const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.design-nav a').forEach((link) => {
  const linkPage = new URL(link.href, location.href).pathname.split('/').pop() || 'index.html';
  if (linkPage === currentPage) link.setAttribute('aria-current', 'page');
});

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const progress = document.querySelector('.progress');
if (progress) {
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', updateProgress, { passive: true });
  addEventListener('resize', updateProgress);
  updateProgress();
}
