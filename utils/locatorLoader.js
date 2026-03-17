const YAML=require('yamljs')
const path=require('path')

const locators= YAML.load(
    path.join(__dirname,'../locators/locators.yaml')
)

module.exports =locators;