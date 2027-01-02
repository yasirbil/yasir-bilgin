import copy
import json
import sys
import tempfile
import unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
import article_discovery as ad
import knowledge_integration as ki

def html(data):
    return '<html><head><script type="application/json" id="yb-discovery">'+json.dumps(data,ensure_ascii=False)+'</script></head><body>Test</body></html>'

class DiscoveryTest(unittest.TestCase):
    def setUp(self):
        self.pages,self.paths,self.concepts,self.questions,self.editorial=ki.load()
        self.path='/atlas/global-history/automation-fixture.html'
        self.value={'schema':1,'question':'How does a test fixture demonstrate integration?','paths':['Reading a civilization'],'concepts':{'Change':'Test lens'},'related':['/atlas/global-history/global-awakening-enlightenment-movements.html'],'note':'Fixture, not a published article.'}

    def test_source_contract(self):
        self.assertEqual(ad.parse(html(self.value)),{k:v for k,v in self.value.items() if k!='schema'})
        self.assertIsNone(ad.parse('<html><head></head><body>Legacy article</body></html>'))
        for broken in (html(self.value).replace('application/json','text/javascript'),html(self.value).replace('</head>','</head><body>') .replace('<head>','<head></head>'),html(self.value).replace('"schema": 1','"schema": 1, "schema": 1'),html({**self.value,'paths':'bad'}),html({**self.value,'question':'<bad>'}),html(self.value).replace('</head>',html(self.value).split('<head>')[1].split('</head>')[0]+'</head>')):
            with self.assertRaises(ValueError):ad.parse(broken)

    def test_one_html_grows_catalog_and_rejects_invalid(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)
            f=root/self.path.lstrip('/')
            f.parent.mkdir(parents=True)
            f.write_text(html(self.value))
            prior={'schema':1,'baseline':[],'approved':{}}
            pages={**self.pages,self.path:{**self.pages[self.value['related'][0]],'title':'Fixture title'}}
            # Use only the fixture as an input to demonstrate that no hand-edited manifest is necessary.
            result=ad.derive(root,{self.path:pages[self.path]},prior)
            self.assertEqual(set(result['approved']),{self.path})
            combined=copy.deepcopy(self.editorial)
            combined['approved'].update(result['approved'])
            ki.validate(pages,self.paths,self.concepts,self.questions,combined)
            home=ki.render_home((ki.ROOT/'index.html').read_text(),pages,combined['approved'])
            self.assertEqual(len(ki.Questions(home).rows),len(self.questions)+len(combined['approved']))
            self.assertEqual(home.count('class="inquiry" href="'+self.path+'"'),1)
            route=home.split('<h3>Reading a civilization</h3>')[1].split('</ol>')[0]
            self.assertIn(self.path,route)
            self.assertIn(self.path,ki.render_reader((ki.ROOT/'assets/reader.js').read_text(),combined['approved'],self.questions))
            for field,bad in [('question','  '+self.questions[0][1].upper()+'  '),('concepts',{'Made up name':'Lens'}),('paths',['Made up route']),('related',[self.path]),('related',['/missing.html'])]:
                modified=copy.deepcopy(combined)
                modified['approved'][self.path][field]=bad
                with self.assertRaises(ValueError):ki.validate(pages,self.paths,self.concepts,self.questions,modified)
            f.write_text('<html><head></head><body>Missing metadata</body></html>')
            with self.assertRaisesRegex(ValueError,'Missing yb-discovery'):ad.derive(root,{self.path:pages[self.path]},result)

    def test_all_real_metadata_matches_generated_manifest(self):
        self.assertEqual(ad.derive(ki.ROOT,self.pages,self.editorial),self.editorial)

if __name__=='__main__':unittest.main()

