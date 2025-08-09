import { NextPageContext } from "next";
import { logError } from "@/lib/logger";

function ErrorPage({ statusCode }: { statusCode?: number }) {
    return (
        <p>
            {statusCode
                ? `An error ${statusCode} occurred on server`
                : "An error occurred on client"}
        </p>
    );
}

ErrorPage.getInitialProps = ({ res, err }: NextPageContext) => {
    const statusCode = res?.statusCode || err?.statusCode || 500;
    if (err) {
        logError(err);
    }
    return { statusCode };
};

export default ErrorPage;
