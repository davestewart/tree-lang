#!/usr/bin/env node
import { Command } from 'commander'
import { parse } from '@tree-lang/core'

const program = new Command()

program
  .name('tree')
  .description('Tree language CLI')
  .version('0.0.0')

program.command('parse')
  .argument('<string>', 'string to parse')
  .action((str) => {
    // eslint-disable-next-line no-console
    console.log(parse(str))
  })

program.parse()
