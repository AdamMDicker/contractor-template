import test from 'node:test'
import assert from 'node:assert/strict'
import { createVibeClient } from './connector.mjs'
import { applyPilotContent } from './pilot.mjs'
const config = {apiUrl:'https://backend.example/api/v1', siteId:'site_test',publicReadToken:'pk_test'}
const setup = () => {
  const title = {textContent:'What we build.'}, body = {textContent:'Inside your home, from one room to the whole house.'}
  return { title,body,root:{querySelector:selector=>selector.includes('title')?title:body} }
}
test('only mapped text changes and markup stays text',async()=>{
  const {title,body,root} = setup()
  const client = createVibeClient(config,async (url,options)=>{
    assert.match(url,/sites\/site_test\/pages\/services$/)
    assert.equal(options.headers.Authorization,'Bearer pk_test')
    return Response.json({slug:'services',title:'<b>New title</b>',body:'New service description.'})
  })
  assert.equal(await applyPilotContent(root,client),true)
  assert.equal(title.textContent,'<b>New title</b>')
  assert.equal(body.textContent,'New service description.')
})
test('not configured, API failure, or long copy preserve existing text',async()=>{
  const {title,root} = setup()
  assert.equal(await applyPilotContent(root,null),false)
  assert.equal(await applyPilotContent(root,createVibeClient(config,async()=>{throw Error('offline')})),false)
  assert.equal(await applyPilotContent(root,{getPage:async()=>({title:'x'.repeat(81),body:'change'})}),false)
  assert.equal(title.textContent,'What we build.')
})
