import {locales} from "../../lib/i18n";
export function generateStaticParams(){return locales.map(locale=>({locale}));}
export default async function LocaleLayout({children,params}){const {locale}=await params;return <div lang={locale} dir={locale==="ar"?"rtl":"ltr"}>{children}</div>}
