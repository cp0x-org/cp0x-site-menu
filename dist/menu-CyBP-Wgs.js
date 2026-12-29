// src/data.ts
/** The link to the site itself, the first header link of the compact menu. */
var SITE_HOME = {
	id: "site",
	title: "cp0x",
	path: "/"
};
/** The header links before "More", in the site's order. */
var SITE_LINKS = [
	{
		id: "deals",
		title: {
			en: "Deals",
			ru: "Проекты",
			zh: "项目"
		},
		path: "/"
	},
	{
		id: "for_projects",
		title: {
			en: "For Projects",
			ru: "Для проектов",
			zh: "面向项目方"
		},
		path: "/forprojects"
	},
	{
		id: "reports",
		title: {
			en: "Reports",
			ru: "Отчеты",
			zh: "报告"
		},
		path: "/docs/reports/2025"
	},
	{
		id: "pi",
		title: {
			en: "Permissionless Interfaces",
			ru: "Интерфейсы",
			zh: "无许可接口"
		},
		href: "https://pi.cp0x.com"
	},
	{
		id: "delegations",
		title: {
			en: "Delegations",
			ru: "Делегации",
			zh: "委托"
		},
		path: "/delegations"
	},
	{
		id: "staking",
		title: {
			en: "Staking",
			ru: "Стейкинг",
			zh: "质押"
		},
		path: "/staking"
	}
];
var MORE_LABEL = {
	en: "More",
	ru: "Ещё",
	zh: "更多"
};
var EXPLORE_TITLE = {
	en: "Explore",
	ru: "Обзор",
	zh: "探索"
};
var EXPLORE_SUBTITLE = {
	en: "A map of our services and tools",
	ru: "Карта наших сервисов и инструментов",
	zh: "我们的服务与工具一览"
};
var EXPLORE_COMMUNITY = {
	en: "Join our community",
	ru: "Присоединяйтесь к нашему комьюнити",
	zh: "加入我们的社区"
};
/** The columns of the "More" panel; the last one is the site's Resources column. */
var EXPLORE_SECTIONS = [
	{
		id: "permissionless",
		title: "Permissionless",
		items: [
			{
				id: "aave",
				title: "Aave",
				icon: "aave.svg",
				href: "https://aave.cp0x.com"
			},
			{
				id: "morpho",
				title: "Morpho",
				icon: "morpho.svg",
				href: "https://morpho.cp0x.com"
			},
			{
				id: "euler",
				title: "Euler",
				icon: "euler.svg",
				href: "https://euler.cp0x.com"
			},
			{
				id: "uniswap",
				title: "Uniswap",
				icon: "uniswap.svg",
				href: "https://uniswap.cp0x.com"
			},
			{
				id: "spark",
				title: "Spark",
				icon: "spark.svg",
				href: "https://spark.cp0x.com"
			},
			{
				id: "all-interfaces",
				title: {
					en: "All interfaces",
					ru: "Все интерфейсы",
					zh: "全部接口"
				},
				description: {
					en: "10+ more protocols",
					ru: "ещё 10+ протоколов",
					zh: "还有 10+ 个协议"
				},
				icon: "pi.svg",
				href: "https://pi.cp0x.com"
			}
		]
	},
	{
		id: "tools",
		title: {
			en: "Tools",
			ru: "Инструменты",
			zh: "工具"
		},
		items: [
			{
				id: "wrap",
				title: "Wrap",
				description: {
					en: "Wrap and unwrap native tokens into their wrapped versions",
					ru: "Преобразование собственных токенов блокчейна в их обернутые версии",
					zh: "将原生区块链代币转换为包装代币"
				},
				icon: "wrap.png",
				href: "https://wrap.cp0x.com"
			},
			{
				id: "akash",
				title: "Akash Console",
				description: {
					en: "Deploy and manage decentralized cloud infrastructure on Akash Network",
					ru: "Развертывайте и управляйте децентрализованной инфраструктурой облака на сети Akash",
					zh: "在 Akash 网络上部署和管理去中心化的云计算基础设施"
				},
				icon: "akash.svg",
				href: "https://akash.cp0x.com"
			},
			{
				id: "hlrecovery",
				title: "HL Recovery",
				description: {
					en: "Get your assets out of Hyperliquid.",
					ru: "Получите свои активы из Hyperliquid.",
					zh: "从 Hyperliquid 获取您的资产。"
				},
				icon: "hlrecovery.gif",
				href: "https://hlrecovery.cp0x.com"
			},
			{
				id: "gwei",
				title: ".gwei",
				description: {
					en: ".gwei is an ownerless namespace on Ethereum",
					ru: ".gwei - это бесхозный пространства на Ethereum",
					zh: ".gwei - 以太坊上的无主命名空间"
				},
				icon: "gwei.svg",
				href: "https://gwei.cp0x.com"
			},
			{
				id: "swap",
				title: "Swap",
				description: {
					en: "Swap tokens across chains with the best available routes",
					ru: "Обмен токенов между сетями по лучшим доступным маршрутам",
					zh: "跨链兑换代币，选择最佳可用路径"
				},
				icon: "swap.svg",
				href: "https://swap.cp0x.com"
			}
		]
	},
	{
		id: "dashboards",
		title: "Dashboards",
		items: [
			{
				id: "vaults",
				title: "Perp DEX Vaults",
				description: {
					en: "Curated DeFi vaults and yields",
					ru: "Курируемые DeFi-волты и доходности",
					zh: "精选 DeFi 金库与收益"
				},
				icon: "vaults.svg",
				path: "/perp-dex-vaults"
			},
			{
				id: "x402",
				title: "x402",
				description: "Facilitators verify and settle x402 payments and index paid services.",
				icon: "x402.svg",
				href: "https://x402.cp0x.com"
			},
			{
				id: "rwa",
				title: "RWA Explorer",
				description: {
					en: "Explore tokenized stocks and compare their DeFi opportunities",
					ru: "Исследуйте токенизированные акции и сравните их DeFi возможности",
					zh: "探索代币化股票并比较它们的 DeFi 机会"
				},
				icon: "rwa.svg",
				href: "https://rwa.cp0x.com"
			},
			{
				id: "restricted",
				title: "Restricted",
				description: {
					en: "Track and analyze how DeFi and Web3 interfaces restrict user access",
					ru: "Отслеживайте и анализируйте, как DeFi и Web3 интерфейсы ограничивают доступ пользователей",
					zh: "跟踪和分析 DeFi 和 Web3 接口如何限制用户访问"
				},
				icon: "restricted.svg",
				href: "https://restricted.cp0x.com"
			},
			{
				id: "dao",
				title: "DAO",
				description: {
					en: "cp0x governance activity across 20+ DAOs",
					ru: "Активность cp0x в управлении 20+ DAO",
					zh: "cp0x 在 20+ 个 DAO 中的治理活动"
				},
				icon: "dao.svg",
				href: "https://dao.cp0x.com"
			},
			{
				id: "defi-dna",
				title: "DeFi DNA",
				description: {
					en: "DeFi risk feeds side by side, verbatim",
					ru: "DeFi risk-фиды бок о бок, как опубликовано",
					zh: "并排对照 DeFi 风险数据源原文"
				},
				icon: "defi-dna.svg",
				href: "https://defidna.io"
			},
			{
				id: "inference",
				title: "Inference",
				description: {
					en: "Compare LLM API prices, speed, benchmarks and privacy",
					ru: "Сравнение цен API, скорости, бенчмарков и приватности AI-провайдеров",
					zh: "比较各 AI 推理服务商的 API 价格、速度、基准测试与隐私政策"
				},
				icon: "inference.svg",
				href: "https://inference.cp0x.com"
			}
		]
	},
	{
		id: "resources",
		title: {
			en: "Resources",
			ru: "Ресурсы",
			zh: "资源"
		},
		items: [
			{
				id: "learn",
				title: "Learn",
				description: {
					en: "Articles, knowledge maps and emulators",
					ru: "Статьи, карта знаний и эмуляторы",
					zh: "文章、知识地图与交互模拟器"
				},
				icon: "learn.svg",
				href: "https://learn.cp0x.com"
			},
			{
				id: "loyalty",
				title: {
					en: "Loyalty",
					ru: "Loyalty",
					zh: "忠诚度"
				},
				description: {
					en: "Loyalty program and ranks",
					ru: "Программа лояльности и звания",
					zh: "忠诚度计划与等级"
				},
				icon: "loyalty.svg",
				path: "/loyalty"
			},
			{
				id: "docs",
				title: {
					en: "Docs",
					ru: "Документация",
					zh: "文档"
				},
				description: {
					en: "Guides, reports and documentation",
					ru: "Гайды, отчёты и документация",
					zh: "指南、报告与文档"
				},
				icon: "docs.svg",
				path: "/docs"
			},
			{
				id: "blog",
				title: {
					en: "Blog",
					ru: "Блог",
					zh: "博客"
				},
				description: {
					en: "News, research and updates",
					ru: "Новости, исследования и апдейты",
					zh: "新闻、研究与动态"
				},
				icon: "blog.svg",
				path: "/blog"
			},
			{
				id: "about",
				title: {
					en: "About",
					ru: "О нас",
					zh: "关于我们"
				},
				description: {
					en: "Who we are and what we build",
					ru: "Кто мы и что делаем",
					zh: "我们是谁以及我们在做什么"
				},
				icon: "about.svg",
				path: "/about"
			},
			{
				id: "mediaKit",
				title: {
					en: "Media Kit",
					ru: "Media Kit",
					zh: "媒体工具包"
				},
				description: {
					en: "Logos and brand assets",
					ru: "Логотипы и бренд-материалы",
					zh: "标志与品牌素材"
				},
				icon: "media-kit.svg",
				path: "/about#media-kit"
			},
			{
				id: "tgBot",
				title: {
					en: "Our bot",
					ru: "Наш бот",
					zh: "我们的机器人"
				},
				description: {
					en: "Deals, OTC and vault tracking",
					ru: "Сделки, OTC и трекинг волтов",
					zh: "交易、OTC 与金库追踪"
				},
				icon: "telegram.svg",
				href: "https://t.me/cp0x_v2_bot"
			}
		]
	}
];
var EXPLORE_SOCIAL = [
	{
		id: "x",
		label: "X",
		href: "https://x.com/cp0xdotcom"
	},
	{
		id: "telegram",
		label: "Telegram",
		href: "https://t.me/cp0xdotcom"
	},
	{
		id: "github",
		label: "GitHub",
		href: "https://github.com/cp0x-org"
	}
];
// src/menu.ts
/**
* The top menu of cp0x.com, resolved for one language: labels as strings and every entry as a full link.
* Plain data, no DOM: `@cp0x/site-menu/data` gives it to a page that draws the menu itself.
*/
/** Picks the menu language from a locale such as "zh-CN"; anything unknown reads as English. */
function siteMenuLanguage(locale) {
	const language = locale?.toLowerCase().split(/[-_]/)[0];
	return language === "ru" || language === "zh" ? language : "en";
}
function siteMenu(locale, options = {}) {
	const language = siteMenuLanguage(locale);
	const origin = (options.origin ?? "https://cp0x.com").replace(/\/$/, "");
	const iconBase = options.iconBase ?? `${origin}/uploads/icons/`;
	const prefix = language === "en" ? "" : `/${language}`;
	const text = (value) => typeof value === "string" ? value : value[language] || value.en;
	const sitePage = (path) => {
		const [pathname, hash] = path.split("#");
		const page = `${prefix}${pathname === "/" ? "" : pathname}` || "/";
		return `${origin}${page}${hash ? `#${hash}` : ""}`;
	};
	const link = (entry) => ({
		id: entry.id,
		label: text(entry.title),
		href: entry.href ?? sitePage(entry.path ?? "/"),
		external: entry.href !== void 0,
		...entry.description === void 0 ? {} : { description: text(entry.description) },
		...entry.icon === void 0 ? {} : { icon: iconBase + entry.icon }
	});
	return {
		language,
		links: (options.compact ? [SITE_HOME, ...SITE_LINKS.filter((entry) => entry.id === "pi")] : SITE_LINKS).map(link),
		more: text(MORE_LABEL),
		explore: {
			title: text(EXPLORE_TITLE),
			subtitle: text(EXPLORE_SUBTITLE),
			community: text(EXPLORE_COMMUNITY),
			sections: EXPLORE_SECTIONS.map((section) => ({
				id: section.id,
				title: text(section.title),
				items: section.items.map(link)
			})),
			social: EXPLORE_SOCIAL
		}
	};
}
export { siteMenuLanguage as n, siteMenu as t };
