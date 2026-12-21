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

namespace local_extendednav\output;

use core\output\react_component_renderable;
use core\output\renderable;
use core\output\renderer_base;

/**
 * A page of the plugin that a React component draws (js/esm/src), with its data, its texts and the icons of the theme.
 *
 * The texts and the icons go with the page, so the component draws itself complete the first time. Until it does, a placeholder
 * with the shape of a list holds its place.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class screen implements react_component_renderable, renderable {
    /** @var array Texts and icons every screen with a list uses. */
    private const LISTING = [
        'strings' => ['clear_filters', 'empty_search_text', 'empty_search_title', 'next_page', 'pager_range', 'previous_page',
            'rows_per_page'],
        'moodle' => ['all', 'clear', 'filters', 'firstpage', 'lastpage', 'loading'],
        'icons' => ['a/search', 'e/cancel', 'i/filter', 'i/next', 'i/previous', 'i/reload', 't/angles-left',
            't/angles-right'],
    ];

    /** @var array Texts and icons of the column and the select of the navigations. */
    private const ORIGINS = [
        'strings' => ['navigation_off', 'navigations', 'noresults', 'search_navigations'],
    ];

    /** @var array Texts and icons of the dialog that asks before an action. */
    private const CONFIRM = [
        'strings' => ['skipped_more', 'skipped_nodes'],
        'moodle' => ['cancel'],
    ];

    /** @var array Texts of the question before turning off a navigation that blocks pages. */
    private const TURNOFF = [
        'strings' => ['navigation_turn_off', 'navigation_turn_off_title', 'status_confirm_yes'],
    ];

    /**
     * @var array What each screen says and draws: its strings of the plugin, its strings of Moodle and its icons of Moodle,
     * besides the ones of the parts it is made of.
     */
    private const SCREENS = [
        'Status' => [
            'parts' => [self::CONFIRM, self::TURNOFF],
            'strings' => ['saved', 'status_confirm', 'status_confirm_title', 'status_desc', 'status_group_count', 'status_manage',
                'status_plugin', 'status_plugin_desc', 'status_plugin_off', 'status_switch', 'status_upgrade_pending'],
        ],
        'Exceptions' => [
            'parts' => [self::LISTING],
            'strings' => ['exceptions_context', 'exceptions_empty_text', 'exceptions_empty_title', 'exceptions_kind',
                'exceptions_open', 'exceptions_overview', 'exceptions_overview_desc', 'exceptions_search', 'navigations',
                'separator'],
            'moodle' => ['actions', 'activities', 'categories', 'courses'],
            'icons' => ['i/course', 'i/withsubcat', 't/edit'],
        ],
        'Kinds' => [
            'parts' => [self::LISTING, self::ORIGINS],
            'strings' => ['kinds_caption', 'kinds_changes', 'kinds_desc', 'kinds_exceptions', 'kinds_kind', 'kinds_lastchange',
                'kinds_search'],
            'icons' => ['i/activities'],
        ],
        'ActivityLog' => [
            'parts' => [self::LISTING, self::ORIGINS],
            'strings' => ['action_created', 'action_deleted', 'action_updated', 'activity_copying', 'activity_empty_text',
                'activity_empty_title', 'activity_filter_action', 'activity_filter_date', 'activity_from', 'activity_log',
                'activity_node', 'activity_search', 'activity_to', 'change_after', 'change_before', 'change_field', 'changes_of',
                'changes_title', 'filter_date_last30', 'filter_date_month', 'filter_date_range', 'filter_date_since',
                'filter_date_today', 'filter_date_until', 'filter_date_week', 'list_caption_activity', 'separator'],
            'moodle' => ['action', 'ip_address', 'time', 'user'],
            'icons' => ['i/report'],
        ],
        'ManageNodes' => [
            'parts' => [self::LISTING, self::ORIGINS, self::CONFIRM, self::TURNOFF],
            'strings' => ['add_node', 'delete_node_named', 'delete_nodes_text', 'delete_nodes_title', 'discover', 'discover_done',
                'discover_help', 'discover_none', 'drag_node_named', 'edit_node', 'edit_node_named', 'empty_level_text',
                'empty_level_title', 'empty_nodes_text', 'empty_nodes_title', 'exceptions_overview', 'exceptions_where', 'export',
                'export_choose', 'export_choose_help', 'export_everything', 'export_everything_help', 'export_this', 'find_nodes',
                'hide_node_named', 'hide_nodes_admins', 'hide_nodes_admins_help', 'hide_nodes_block', 'hide_nodes_block_help',
                'hide_nodes_text', 'hide_nodes_title', 'hide_selected', 'import', 'list_caption_nodes', 'manage_plugin_off',
                'navigation_off_help', 'navigation_on', 'navigation_on_help', 'nodes_changed', 'nodes_count_label', 'nodes_found',
                'open_level_named', 'open_sample_page', 'order_own', 'order_reset', 'order_reset_text', 'order_reset_title',
                'origin', 'origin_custom', 'origin_custom_help', 'origin_native', 'origin_native_help', 'reset',
                'reset_nodes_text', 'reset_nodes_title', 'restriction', 'restrictions_title', 'results_count', 'saved',
                'search_nodes', 'select_node_named', 'selected_count', 'selection', 'show_node_named', 'show_nodes_text',
                'show_nodes_title', 'show_selected', 'status_page', 'title', 'tree_path', 'url', 'vis_all', 'vis_hidden',
                'vis_roles', 'visibility'],
            'moodle' => ['actions', 'delete', 'hide', 'move', 'selectall', 'show'],
            'icons' => ['e/undo', 'i/checkedcircle', 'i/dragdrop', 'i/export', 'i/externallink', 'i/folder', 'i/import',
                'i/search', 'i/uncheckedcircle', 't/add', 't/delete', 't/edit', 't/hide', 't/show'],
        ],
    ];

    /** @var string[] What the message of a screen that fails needs, and so every screen. */
    private const FAILURE = ['strings' => ['error_loading_title', 'try_again'], 'icons' => ['i/reload', 'i/warning']];

    /**
     * Creates the screen.
     *
     * @param string $component The component, one of SCREENS.
     * @param array $props What the component receives besides its texts.
     * @param string[] $region The data attributes of the root of the screen, by name without data-: the placeholder has them
     *     too, so what looks for the screen as the page loads, such as a guided tour, finds it.
     */
    public function __construct(
        /** @var string The component. */
        private readonly string $component,
        /** @var array What the component receives besides its texts. */
        private readonly array $props = [],
        /** @var string[] The data attributes of the root of the screen. */
        private readonly array $region = [],
    ) {
        if (!isset(self::SCREENS[$component])) {
            throw new \coding_exception('Unknown screen: ' . $component);
        }
    }

    /**
     * The screens there are.
     *
     * @return string[] Names of components.
     */
    public static function names(): array {
        return array_keys(self::SCREENS);
    }

    #[\Override]
    public function get_react_component_name(): string {
        return 'local_extendednav/' . $this->component;
    }

    #[\Override]
    public function get_react_component_props(renderer_base $renderer): \stdClass {
        return (object)($this->props + ['strings' => $this->strings($renderer)]);
    }

    /**
     * Draws the element the component fills in, with the placeholder inside until it does.
     *
     * @return string The HTML.
     */
    public function render(): string {
        global $OUTPUT;

        $attributes = [];
        foreach ($this->region as $name => $value) {
            $attributes[] = ['name' => 'data-' . $name, 'value' => $value];
        }
        $placeholder = $OUTPUT->render_from_template('local_extendednav/screen_loading', ['attributes' => $attributes]);
        // React clears the element before it draws in it. Moodle writes it empty, so the placeholder goes before its closing tag.
        return substr(rtrim($OUTPUT->render($this)), 0, -strlen('</div>')) . $placeholder . '</div>';
    }

    /**
     * The texts and the icons of the screen. A text keeps the places of its values ({$a}), which the component fills in.
     *
     * @param renderer_base $renderer The renderer, which draws the icons with the theme.
     * @return string[] The texts of the plugin by name, the ones of Moodle by moodle:name and the icons by pix:component/name.
     */
    private function strings(renderer_base $renderer): array {
        $screen = self::SCREENS[$this->component];
        $strings = [];
        foreach ([$screen, self::FAILURE, ...($screen['parts'] ?? [])] as $part) {
            foreach ($part['strings'] ?? [] as $name) {
                $strings[$name] = get_string($name, 'local_extendednav');
            }
            foreach ($part['moodle'] ?? [] as $name) {
                $strings['moodle:' . $name] = get_string($name);
            }
            foreach ($part['icons'] ?? [] as $name) {
                $strings['pix:core/' . $name] = $renderer->pix_icon($name, '');
            }
        }
        // The navigations and the entries of a list name their own icons.
        $props = $this->props;
        array_walk_recursive($props, static function ($value, $key) use (&$strings, $renderer): void {
            if ($key === 'icon' && $value !== 'monologo') {
                $strings['pix:core/' . $value] ??= $renderer->pix_icon($value, '');
            }
        });
        return $strings;
    }
}
