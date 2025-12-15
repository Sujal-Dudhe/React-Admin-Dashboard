import { motion } from 'framer-motion'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts'

const CATEGORY_DATA = [
    { name: "Electronics", value: 4500},
    { name: "Clothing", value: 3200},
    { name: "Home & Garden", value: 2800},
    { name: "Books", value: 2100},
    { name: "Sports & Outdoors", value: 1900},
]

const COLORS = ["#6366F1", "#8B5CF6", "#EC4899", "#10B981", "#F59E0B"];

const CategoryDistributionChart = () => {
  return (
    <motion.div 
    className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    >
        <h2 
        className="text-lg font-medium mb-4"
        >
            Category Distribution</h2>
            <div className='h-80 w-full min-w-[300px]'>
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <PieChart>
                        <Pie 
                        data={CATEGORY_DATA}
                        cx={"50%"}
                        cy={"50%"}
                        labelLine={true}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        > 
                        {CATEGORY_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]}/>
                        ))}
                        </Pie>

                        <Tooltip 
                        contentStyle={{
                            backgroundColor: "rgba(31, 41, 55, 0.8)",
                            borderColor: "#4B5563"
                        }}
                        itemStyle={{ color: "#E5E7EB"}}
                        />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
    </motion.div>
  )
}

export default CategoryDistributionChart