// dsh-background — node half.
//
// Pure client UI plugin: the node side exists only so the plugin appears in
// the host Loader (lifecycle follows the host; the browser half ships via
// exports["./client"], discovered through the package.json dsh.client
// declaration). No host-side behavior.
export function apply() {}
