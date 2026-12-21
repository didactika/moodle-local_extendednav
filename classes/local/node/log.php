<?php
// This file is part of Moodle - https://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

namespace local_extendednav\local\node;

use local_extendednav\menu_manager;

/**
 * The activity log of the navigations: who created, changed or deleted each node, when, and what changed.
 *
 * The events of the nodes go to the log of Moodle as any other. That log has every action of the site and no index on the
 * plugin nor on the navigation, so reading it takes longer as the site grows. The plugin keeps its own entries, with an index on
 * the navigation and the time, and its pages read only those.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class log {
    /** @var string The table of the entries. */
    public const TABLE = 'local_extendednav_log';

    /** @var string[] Actions the events of the nodes record. */
    public const ACTIONS = ['created', 'updated', 'deleted'];

    /**
     * Writes the entry of an event.
     *
     * @param \core\event\base $event An event of a node.
     */
    public static function record(\core\event\base $event): void {
        global $DB;

        // Until the upgrade that creates the table ends, the files are newer than the database: nodes may still change, as when a
        // role is deleted or in a step of the upgrade, and the log of Moodle has those changes.
        if (menu_manager::upgrade_pending() && !$DB->get_manager()->table_exists(self::TABLE)) {
            return;
        }
        $DB->insert_record(self::TABLE, self::entry(
            $event->action,
            (int)$event->objectid,
            (int)$event->userid,
            (int)$event->timecreated,
            CLI_SCRIPT ? '' : (string)getremoteaddr(''),
            (array)$event->other
        ), false);
    }

    /**
     * Builds an entry.
     *
     * @param string $action One of ACTIONS.
     * @param int $nodeid Id of the node.
     * @param int $userid Who did it, 0 for nobody.
     * @param int $time When.
     * @param string $ip Address it was done from, or empty.
     * @param array $other What the event says of the node: menu, nodekey and changes.
     * @return \stdClass
     */
    public static function entry(string $action, int $nodeid, int $userid, int $time, string $ip, array $other): \stdClass {
        $changes = is_array($other['changes'] ?? null) ? $other['changes'] : [];
        return (object)[
            'menu' => \core_text::substr((string)($other['menu'] ?? ''), 0, 50),
            'nodekey' => \core_text::substr((string)($other['nodekey'] ?? ''), 0, 50),
            'nodeid' => $nodeid,
            'action' => $action,
            'userid' => max($userid, 0),
            'ip' => \core_text::substr($ip, 0, 45),
            'changes' => $changes ? json_encode($changes) : null,
            'timecreated' => $time,
        ];
    }
}
