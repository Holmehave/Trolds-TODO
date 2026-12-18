# Home Assistant dashboard setup

This guide applies to trolls-todo 17.0 and Home Assistant integration 1.5.15.

## 1. Connect the integration

- Install trolls-todo from your custom integration marketplace using https://github.com/Holmehave/trolls-todo.
- Restart Home Assistant and add trolls-todo under Settings → Devices & services.
- Enter the base URL of your app, for example `http://192.168.1.50:8097`, and the read token (`HA_TOKEN` in the app's .env file).
- Ensure Home Assistant can reach the app. For separate hosts, configure BIND_IP appropriately and restrict access to trusted networks.

## 2. Enable interactive actions (optional)

Set a separate strong `HA_CHILD_ACTION_TOKEN` in the app's .env file and recreate the app container. Open the integration's configuration options in Home Assistant and enter the same child action token. Child actions also require the child's existing password. Leave the parent action token empty for a child-facing dashboard; approve chores and reward requests in the app. Never put tokens or passwords in dashboard YAML.

## 3. Dashboard resources

The integration automatically registers and updates its JavaScript resource in Lovelace storage mode. If you manage resources in YAML, add the following resource to your existing Lovelace resources configuration:

```yaml
- url: /familieopgaver/kitchen-card.js?v=1.5.9
  type: module
```

Update the version query when upgrading a manually managed resource. Do not register duplicate copies.

## 4. Individual child card

Open a dashboard, select Edit dashboard → Add card → Manual, and paste:

```yaml
type: custom:familieopgaver-child-card
child_name: Alex
```

Replace Alex with the child's actual name in trolls-todo. Alternatively use `child_id: 1` with the actual numeric member ID instead of child_name.

## 5. Full-screen family dashboard

Create a dedicated dashboard under Settings → Dashboards. Edit its view and select Panel (one card). Add a manual card:

```yaml
type: custom:familieopgaver-family-card
children:
  - Alex
  - Sam
  - Jamie
  - Taylor
```

Always supply your own children's names. The current family layout is optimized for four children.

Alternatively, for a new empty dashboard, use the raw configuration editor and paste this complete example:

```yaml
views:
  - title: Family
    path: family
    type: panel
    cards:
      - type: custom:familieopgaver-family-card
        children:
          - Alex
          - Sam
          - Jamie
          - Taylor
```

Do not replace an existing dashboard configuration unless you intend to remove its other views.

## 6. Wall-mounted touchscreens

- Use a landscape display, ideally 1920 × 1080 or larger.
- The family card uses four columns above 1450 CSS pixels, two columns at smaller widths and one column at 680 CSS pixels or below. Browser zoom and display scaling affect these breakpoints.
- The card follows Home Assistant theme variables; Fluvy is an optional theme, not a dependency.
- Use a dedicated non-administrator Home Assistant account for a shared touchscreen. Keep parent credentials private.
- Open the dedicated dashboard in your browser's kiosk or full-screen mode if desired.

## 7. Daily use

The cards show avatars, coin balances, today's available chores and rewards. Chores are sorted by time of day; expired and non-open chores are hidden. Children can submit completions and request rewards when actions are enabled. Parents approve requests in trolls-todo. Dashboard language follows the app's system language (Danish or English).

## Troubleshooting

- Custom element not found: check dashboard resources, restart Home Assistant and refresh the browser.
- No family data: check the app URL, network connectivity and read token.
- Child not found: check the configured name or ID.
- Actions fail: check the child action token and child's password.
- Old artwork or layout: update the integration and reload the dashboard, clearing browser cache if needed.

The internal integration domain and card types retain the name familieopgaver for compatibility.
