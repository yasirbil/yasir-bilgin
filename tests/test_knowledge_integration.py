import copy
import sys
import unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import knowledge_integration as ki

class Integration(unittest.TestCase):
    def setUp(self):
        self.pages,self.paths,self.concepts,self.questions,self.editorial=ki.load()
        self.pilot='/atlas/global-history/global-awakening-enlightenment-movements.html'

    def test_valid(self):
        ki.validate(self.pages,self.paths,self.concepts,self.questions,self.editorial)
        self.assertEqual(len(self.questions),100)
        self.assertEqual(len(self.paths),20)
        self.assertEqual(len(self.concepts),50)
        self.assertTrue(all(len(row[2:])==4 for row in self.concepts))

    def test_invalid(self):
        for key,value in [('paths',['No such route']),('concepts',{'No such concept':'Example'}),('related',[self.pilot]),('question',self.questions[0][1])]:
            e=copy.deepcopy(self.editorial)
            e['approved'][self.pilot][key]=value
            with self.assertRaises(ValueError):
                ki.validate(self.pages,self.paths,self.concepts,self.questions,e)

    def test_proposals_not_published(self):
        path='/atlas/new-test.html'
        self.pages[path]=copy.deepcopy(self.pages[self.pilot])
        original=copy.deepcopy(self.editorial)
        a=ki.suggest(path,self.pages,self.paths,self.concepts,self.questions)
        self.assertEqual(a,ki.suggest(path,self.pages,self.paths,self.concepts,self.questions))
        self.assertEqual(a['status'],'needs editorial review')
        self.assertTrue(a['reading_paths'])
        self.assertEqual(self.editorial,original)
        home=(ki.ROOT/'index.html').read_text()
        self.assertNotIn(path,ki.render_home(home,self.pages,self.editorial['approved']))

    def test_generated(self):
        home=(ki.ROOT/'index.html').read_text()
        reader=(ki.ROOT/'assets/reader.js').read_text()
        approved=self.editorial['approved']
        self.assertEqual(home,ki.render_home(home,self.pages,approved))
        self.assertEqual(reader,ki.render_reader(reader,approved,self.questions))
        self.assertIn(approved[self.pilot]['question'],home)
        self.assertIn('What does the layout of a home say about a good life?',reader)
        self.assertEqual(len(ki.Questions(home).rows),len(self.questions)+len(approved))
        self.assertIn((self.pilot,approved[self.pilot]['question']),ki.Questions(home).rows)
        self.assertIn(f'Explore {len(ki.Questions(home).rows)-3} more questions',home)
        self.assertNotIn('New questions</h3>',home)
        archive=(ki.ROOT/'articles/index.html').read_text()
        for name,lens in approved[self.pilot]['concepts'].items():
            self.assertIn('<li><span>'+lens+'</span>',archive)

if __name__=='__main__':unittest.main()

