const devContainerConfig = {
  name: 'Fastify Clean',
  image: 'mcr.microsoft.com/devcontainers/javascript-node:1-22-bookworm',
  remoteUser: 'node',
  forwardPorts: [3000],
  mounts: ['target=${containerWorkspaceFolder}/node_modules,type=volume'],
  postCreateCommand: 'sudo chown node:node node_modules && npm install',
  waitFor: 'postCreateCommand'
};

export const devContainerCapability = {
  id: 'devcontainer',
  kind: 'infra',
  files: [
    {
      path: '.devcontainer/devcontainer.json',
      content: JSON.stringify(devContainerConfig, null, 2) + '\n'
    }
  ]
};
