// SPDX-License-Identifier: LGPL-2.1-or-later
import QUnit from 'qunit-tests';

import { compare_versions } from "cockpit-version";

QUnit.test("compare_versions", assert => {
    const checks: [string, string, number][] = [
        ["", "", 0],
        ["0", "0", 0],
        ["1", "0", 1],
        ["0", "1", -1],
        ["2", "1.9", 1],
        ["2.0", "2", 1],
        ["2.1.6", "2.5", -1],
        ["2..6", "2.0.6", 0],
    ];

    assert.expect(checks.length);
    for (const [a, b, expected] of checks) {
        assert.strictEqual(Math.sign(compare_versions(a, b)), expected,
                           `compare_versions(${a}, ${b}) = ${expected}`);
    }
});

QUnit.start();
