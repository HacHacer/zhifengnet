import type {
  AppLocale,
  NewsDoc,
  PageDoc,
  ProductDoc,
  ResourceDoc,
  SiteSettingsDoc,
  SolutionDoc,
} from '../types/content'

const placeholder = 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80'

function site(locale: AppLocale): SiteSettingsDoc {
  const map: Record<AppLocale, SiteSettingsDoc> = {
    'zh-CN': {
      locale: 'zh-CN',
      siteName: '致丰微电器',
      tagline: '电子消费行业领先企业，集研发、生产与销售于一体。',
      logoUrl: '',
      phone: '+86 400-000-0000',
      email: 'contact@zhifeng.example.com',
      address: '中国 · 广东省佛山市顺德区致丰科技园',
    },
    en: {
      locale: 'en',
      siteName: 'Zhifeng Micro Electric',
      tagline: 'Leading consumer electronics with R&D, manufacturing, and sales.',
      logoUrl: '',
      phone: '+86 400-000-0000',
      email: 'contact@zhifeng.example.com',
      address: 'Zhifeng Tech Park, Shunde, Foshan, Guangdong, China',
    },
    kk: {
      locale: 'kk',
      siteName: 'Чжифэн Микро Электрик',
      tagline: 'Зерттеу, өндіріс және сатуды біріктірген тұтынушы электроникасы.',
      logoUrl: '',
      phone: '+86 400-000-0000',
      email: 'contact@zhifeng.example.com',
      address: 'Чжифэн технопаркы, Шундэ, Фошань, Гуандун, Қытай',
    },
  }
  return map[locale]
}

function solutions(locale: AppLocale): SolutionDoc[] {
  const base: Record<AppLocale, SolutionDoc[]> = {
    'zh-CN': [
      {
        locale: 'zh-CN',
        slug: 'smart-home-power',
        title: '智能家居配电方案',
        summary: '面向地产与家装渠道的安全配电与智能控制一体化方案。',
        coverUrl: placeholder,
        content:
          '## 概述\n\n致丰提供从配电箱到智能模块的完整方案，支持远程监控与能耗分析。\n\n## 优势\n\n- 自有工厂质控\n- 全国服务网络\n',
        order: 1,
      },
      {
        locale: 'zh-CN',
        slug: 'industrial-oem',
        title: '工业与 OEM 定制',
        summary: '为品牌客户提供从设计验证到批量交付的电器制造服务。',
        coverUrl: placeholder,
        content:
          '## 能力\n\n覆盖模具、注塑、组装与检测全流程，满足多品类小家电与电工产品需求。',
        order: 2,
      },
    ],
    en: [
      {
        locale: 'en',
        slug: 'smart-home-power',
        title: 'Smart home power distribution',
        summary: 'Integrated safe power and smart control for residential projects.',
        coverUrl: placeholder,
        content:
          '## Overview\n\nEnd-to-end offering from distribution panels to smart modules with monitoring.',
        order: 1,
      },
      {
        locale: 'en',
        slug: 'industrial-oem',
        title: 'Industrial & OEM',
        summary: 'Design validation to mass manufacturing for partner brands.',
        coverUrl: placeholder,
        content:
          '## Capabilities\n\nTooling, molding, assembly, and QA across multiple categories.',
        order: 2,
      },
    ],
    kk: [
      {
        locale: 'kk',
        slug: 'smart-home-power',
        title: 'Ақылды үй электрмен жабдықтау',
        summary: 'Тұрғын үй жобалары үшін қауіпсіз электр және смарт басқару.',
        coverUrl: placeholder,
        content:
          '## Шолу\n\nБақылау модульдерімен толық шешім.',
        order: 1,
      },
      {
        locale: 'kk',
        slug: 'industrial-oem',
        title: 'Өнеркәсіп және OEM',
        summary: 'Брендтерге арналған өндіріс қызметі.',
        coverUrl: placeholder,
        content:
          '## Қабілеттер\n\nҚұрал, құрастыру және сапаны бақылау.',
        order: 2,
      },
    ],
  }
  return base[locale]
}

function products(locale: AppLocale): ProductDoc[] {
  const common = (l: AppLocale, slug: string, title: string, cat: string, summary: string): ProductDoc => ({
    locale: l,
    slug,
    title,
    category: cat,
    summary,
    coverUrl: placeholder,
    specs: l === 'zh-CN' ? ['额定电压 220V', '防护等级 IP20', '认证 CCC'] : ['220V', 'IP20', 'CCC'],
    images: [placeholder],
    content: l === 'zh-CN' ? '详细参数与安装说明（演示数据）。' : 'Specs and installation (demo).',
    order: 1,
  })
  return [
    common(locale, 'mcb-series', locale === 'zh-CN' ? '小型断路器系列' : locale === 'kk' ? 'Автоматтар сериясы' : 'MCB series', locale === 'zh-CN' ? '配电' : 'Power', locale === 'zh-CN' ? '家用与商用配电保护。' : 'Residential and commercial protection.'),
    common(locale, 'socket-pro', locale === 'zh-CN' ? 'Pro 系列插座' : locale === 'kk' ? 'Pro розеткалар' : 'Pro sockets', locale === 'zh-CN' ? '电工' : 'Wiring', locale === 'zh-CN' ? '大间距五孔，安全耐用。' : 'Spacious outlets, durable.'),
  ]
}

function resources(locale: AppLocale): ResourceDoc[] {
  const pdf = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
  return [
    {
      locale,
      slug: 'product-catalog-2025',
      title: locale === 'zh-CN' ? '2025 产品目录（PDF）' : locale === 'kk' ? '2025 каталог (PDF)' : '2025 catalog (PDF)',
      type: 'PDF',
      fileUrl: pdf,
      summary: locale === 'zh-CN' ? '全品类概览与选型指引' : 'Overview and selection guide',
      order: 1,
    },
    {
      locale,
      slug: 'install-guide',
      title: locale === 'zh-CN' ? '安装与维护指南' : locale === 'kk' ? 'Орнату нұсқаулығы' : 'Installation guide',
      type: 'PDF',
      fileUrl: pdf,
      summary: locale === 'zh-CN' ? '安全施工要点' : 'Safety notes',
      order: 2,
    },
  ]
}

function news(locale: AppLocale): NewsDoc[] {
  const date = '2025-12-01'
  return [
    {
      locale,
      slug: 'factory-upgrade',
      title:
        locale === 'zh-CN'
          ? '致丰智造基地产线升级顺利完成'
          : locale === 'kk'
            ? 'Зауыт желілері жаңартылды'
            : 'Production lines upgraded at Zhifeng plant',
      summary:
        locale === 'zh-CN'
          ? '提升产能与一致性，更好服务全国渠道伙伴。'
          : 'Higher capacity and consistency for partners.',
      coverUrl: placeholder,
      content:
        locale === 'zh-CN'
          ? '本次升级聚焦关键工站自动化与检测数据追溯（演示正文）。'
          : 'Automation and traceability improvements (demo).',
      publishedAt: date,
      order: 1,
    },
    {
      locale,
      slug: 'partnership-channel',
      title:
        locale === 'zh-CN'
          ? '与区域龙头渠道达成战略合作'
          : locale === 'kk'
            ? 'Өңірлік серіктестік'
            : 'Strategic partnership with regional channel',
      summary: locale === 'zh-CN' ? '拓展服务网络覆盖。' : 'Expanding coverage.',
      coverUrl: placeholder,
      content: locale === 'zh-CN' ? '双方将在培训、备件与联合营销方面深化合作。' : 'Joint training and marketing (demo).',
      publishedAt: '2025-11-18',
      order: 2,
    },
  ]
}

function aboutPage(locale: AppLocale): PageDoc {
  return {
    locale,
    slug: 'about',
    blocks: [
      {
        type: 'intro',
        title: locale === 'zh-CN' ? '公司简介' : locale === 'kk' ? 'Компания' : 'Company',
        body:
          locale === 'zh-CN'
            ? '致丰微电器专注于电工电气与消费类电器领域，拥有现代化工厂与覆盖全国的销售与服务网络。'
            : 'Zhifeng focuses on electrical and consumer appliances with modern plants and nationwide network.',
      },
      {
        type: 'list',
        title: locale === 'zh-CN' ? '核心价值' : locale === 'kk' ? 'Құндылықтар' : 'Values',
        items:
          locale === 'zh-CN'
            ? ['品质为先', '交付可靠', '合作共赢']
            : locale === 'kk'
              ? ['Сапа', 'Уақытылы жеткізу', 'Серіктестік']
              : ['Quality', 'Reliable delivery', 'Partnership'],
      },
    ],
  }
}

export function getMockSite(locale: AppLocale): SiteSettingsDoc {
  return site(locale)
}

export function getMockSolutions(locale: AppLocale): SolutionDoc[] {
  return solutions(locale)
}

export function getMockProducts(locale: AppLocale): ProductDoc[] {
  return products(locale)
}

export function getMockResources(locale: AppLocale): ResourceDoc[] {
  return resources(locale)
}

export function getMockNews(locale: AppLocale): NewsDoc[] {
  return news(locale)
}

export function getMockAbout(locale: AppLocale): PageDoc {
  return aboutPage(locale)
}
