document.addEventListener('DOMContentLoaded', function () {
  const select = document.getElementById('pv-task-select');
  if (!select) return;
  const data = {
    brand: {title:'PR для бизнеса и запуск бренда',copy:'Позиционирование, история бренда, медиа-поводы и контент помогут собрать цельную коммуникацию.',links:[['PR для бизнеса','/uslugi-pr-dlya-biznesa/'],['Запуск бренда','/kommunikacii-dlya-novogo-brenda/']]},
    expert: {title:'Личный бренд и экспертное продвижение',copy:'Начните с ясной специализации, ключевых тем, профиля спикера и системы экспертного контента.',links:[['Продвижение экспертов','/prodvizhenie-ekspertov/'],['Личный бренд руководителя','/lichnyj-brend-rukovoditelya/']]},
    artist: {title:'PR артиста и поддержка релиза',copy:'Объедините образ артиста, релизный календарь, медиа-материалы и контент для аудитории.',links:[['PR для артиста','/prodvizhenie-artista/'],['Музыкальный релиз','/muzykalnyj-reliz-i-radio-promo/']]},
    media: {title:'Работа со СМИ и публичной повесткой',copy:'Подготовьте темы, спикеров и материалы, которые раскрывают экспертизу и новостную ценность проекта.',links:[['Публикации в СМИ','/pr-smi-i-publikacii/'],['Пресс-релизы','/press-reliz-i-infopovod/']]},
    digital: {title:'Сайт, SEO и социальные сети',copy:'Свяжите поисковую структуру сайта, полезный контент и регулярные коммуникации в социальных сетях.',links:[['SEO и контент сайта','/seo-i-kontent-dlya-sajta/'],['SMM-стратегия','/smm-strategiya-i-kontent/']]},
    event: {title:'Продвижение события или запуска',copy:'Соберите историю события, календарь анонсов, материалы участников и коммуникацию после мероприятия.',links:[['Концертный PR','/koncertnyj-pr-i-meropriyatiya/'],['Продюсерское сопровождение','/produserskoe-soprovozhdenie/']]},
    reputation: {title:'Репутация и антикризисные коммуникации',copy:'Начните с аудита публичного поля, приоритетов и согласованных сценариев ответов.',links:[['Управление репутацией','/reputacionnyj-pr/'],['Антикризисные коммуникации','/antikrizisnye-kommunikacii/']]}
  };
  const title = document.getElementById('pv-result-title');
  const copy = document.getElementById('pv-result-copy');
  const links = document.getElementById('pv-result-links');
  function render() {
    const item = data[select.value] || data.brand;
    title.textContent = item.title;
    copy.textContent = item.copy;
    links.replaceChildren();
    item.links.forEach(function (entry) {
      const a = document.createElement('a');
      a.href = entry[1];
      a.textContent = entry[0] + ' ↗';
      links.appendChild(a);
    });
  }
  select.addEventListener('change', render);
  render();
});
