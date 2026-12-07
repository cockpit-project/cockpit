/*
 * Copyright (C) 2026 Red Hat, Inc.
 * SPDX-License-Identifier: LGPL-2.1-or-later
 */
export function compare_versions(a: string, b: string): number {
    function to_ints(str: string): number[] {
        return str.split(".").map(s => s ? parseInt(s, 10) : 0);
    }

    const a_ints = to_ints(a);
    const b_ints = to_ints(b);
    const len = Math.min(a_ints.length, b_ints.length);

    for (let i = 0; i < len; i++) {
        if (a_ints[i] === b_ints[i])
            continue;
        return a_ints[i] - b_ints[i];
    }

    return a_ints.length - b_ints.length;
}
