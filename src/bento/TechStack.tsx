import { Tag } from "../components"
const TechStack = () => {
    return (
        <div className="p-3">
            <h2 className="text-xl font-bold mb-2">Tech Stack</h2>

            <div className="pb-2">
                <p className="font-bold pb-2 text-sm">Frontend</p>
                   <div className="flex flex-wrap gap-3">                  
                    <Tag>JavaScript</Tag>
                    <Tag>TypeScript</Tag>
                    <Tag>React</Tag>
                    <Tag>Next.js</Tag>
                    <Tag>TailwindCSS</Tag>
                   </div>
            </div>

            <div className="pb-2">
            <p className="font-bold pb-2 text-sm">Backend</p>
                   <div className="flex flex-wrap gap-3">
                    <Tag>Node.js</Tag>
                    <Tag>PHP</Tag>
                    <Tag>Python</Tag>
                    <Tag>Laravel</Tag>
                   </div>
            </div>
           
           <div className="pb-2">
            <p className="font-bold pb-2 text-sm">AI & Data</p>
                   <div className="flex flex-wrap gap-3">
                    <Tag>LLM integration</Tag>
                    <Tag>Gemini API</Tag>
                    <Tag>RAG</Tag>
                    <Tag>LangChain</Tag>
                    <Tag>LlamaIndex</Tag>
                    <Tag>Vector databases</Tag>
                   </div>
            </div>

           <div>
            <p className="font-bold pb-2 text-sm">Automation</p>
                   <div className="flex flex-wrap gap-3">
                    <Tag>n8n</Tag>
                    <Tag>Webhooks</Tag>
                    <Tag>Telegram Bot API</Tag>
                    <Tag>SMTP</Tag>
                    <Tag>Data tables</Tag>
                   </div>
            </div>

        </div>
    )
}

export default TechStack
