import type { pageProps } from "../types/page"

const Page = ({ title, children }: pageProps) => {
    return (
        <>
            <title>{title}</title>
            {children}
        </>
    )
}

export default Page