import { test, expect, Page, Locator } from '@playwright/test';
import { ScrapeArtifacts } from './scrape-artifact';

export function testPage(
    artifacts: ScrapeArtifacts,
    title: string,
    url: string,
    locator: string | ((page: Page) => Locator | Locator[]),
    options?: {
        cookie?: { name: string; value: string; url?: string; };
        /** Runs after page load, before the snapshotted containers are located. */
        prepare?: (page: Page) => Promise<void>;
    }
): void {

    test(title, async ({ page, context }, testInfo) => {

        if (options && options.cookie) {
            const cookie = options.cookie;
            await context.addCookies([{ ...cookie, url: cookie.url ?? url }]);
        }

        await page.goto(url);

        if (options && options.prepare) {
            await options.prepare(page);
        }

        const containers = typeof locator === 'string'
            ? [page.locator(locator)]
            : (() => {
                const resolved = locator(page);
                return Array.isArray(resolved) ? resolved : [resolved];
            })();

        const snapshots: string[] = [];
        for (const container of containers) {
            expect(container).toBeAttached();
            await container.scrollIntoViewIfNeeded();
            expect(container).toBeVisible();
            snapshots.push(await container.ariaSnapshot());
        }

        await artifacts.record({
            name: testInfo.title,
            title,
            url: page.url(),
            snapshot: snapshots.join('\n'),
        });
    });
}
